const mongoose = require("mongoose");
const User = require("../models/User");
const Session = require("../models/Session");
const AdminGuard = require("../models/AdminGuard");

const ALLOWED_ROLES = ["student", "teacher", "admin"];
const ALLOWED_STATUSES = ["active", "inactive", "suspended"];

class AdminServiceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "AdminServiceError";
    this.statusCode = statusCode;
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

exports.listUsers = async ({
  page,
  limit,
  search,
  role,
  status,
}) => {
  const filter = {};

  if (role) filter.role = role;
  if (status) filter.status = status;

  if (search) {
    const expression = new RegExp(escapeRegex(search), "i");

    filter.$or = [
      { name: expression },
      { email: expression },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(filter)
      .select(
        "_id name email role status lastLoginAt createdAt updatedAt"
      )
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

async function changeAccountField({
  actingAdminId,
  targetUserId,
  field,
  value,
}) {
  if (!mongoose.isValidObjectId(targetUserId)) {
    throw new AdminServiceError("Invalid account ID.", 400);
  }

  if (String(actingAdminId) === String(targetUserId)) {
    throw new AdminServiceError(
      "You cannot change your own account role or status.",
      403
    );
  }

  if (field === "role" && !ALLOWED_ROLES.includes(value)) {
    throw new AdminServiceError("Invalid account role.", 400);
  }

  if (field === "status" && !ALLOWED_STATUSES.includes(value)) {
    throw new AdminServiceError("Invalid account status.", 400);
  }

  // Ensure the guard collection and its shared record exist before
  // entering a transaction. This avoids collection creation inside
  // the first transaction and handles concurrent initial requests.
  try {
    await AdminGuard.createCollection();
  } catch (error) {
    if (error.code !== 48 && error.codeName !== "NamespaceExists") {
      throw error;
    }
  }

  try {
    await AdminGuard.updateOne(
      { _id: "account-management" },
      { $setOnInsert: { revision: 0 } },
      { upsert: true }
    );
  } catch (error) {
    if (error.code !== 11000) {
      throw error;
    }
  }

  const session = await mongoose.startSession();
  let updatedUser = null;

  try {
    await session.withTransaction(async () => {
      // All account-management transactions write this same record.
      await AdminGuard.updateOne(
        { _id: "account-management" },
        { $inc: { revision: 1 } },
        { session }
      );

      const target = await User.findById(targetUserId).session(session);

      if (!target) {
        throw new AdminServiceError("Account not found.", 404);
      }

      if (target[field] === value) {
        updatedUser = {
          _id: target._id,
          name: target.name,
          email: target.email,
          role: target.role,
          status: target.status,
          lastLoginAt: target.lastLoginAt,
          createdAt: target.createdAt,
          updatedAt: target.updatedAt,
        };
        return;
      }

      const removingActiveAdmin =
        target.role === "admin" &&
        target.status === "active" &&
        (
          (field === "role" && value !== "admin") ||
          (field === "status" && value !== "active")
        );

      if (removingActiveAdmin) {
        const activeAdminCount = await User.countDocuments({
          role: "admin",
          status: "active",
        }).session(session);

        if (activeAdminCount <= 1) {
          throw new AdminServiceError(
            "The last active administrator cannot be demoted or deactivated.",
            409
          );
        }
      }

      await User.updateOne(
        { _id: target._id },
        { $set: { [field]: value } },
        {
          runValidators: true,
          session,
        }
      );

      // Revoke every active session so the account must authenticate
      // again after a role or status change.
      await Session.updateMany(
        {
          userId: target._id,
          revokedAt: null,
        },
        {
          $set: { revokedAt: new Date() },
        },
        { session }
      );

      const refreshed = await User.findById(target._id)
        .select(
          "_id name email role status lastLoginAt createdAt updatedAt"
        )
        .session(session)
        .lean();

      updatedUser = refreshed;
    });
  } finally {
    await session.endSession();
  }

  return updatedUser;
}

exports.updateUserRole = async (actingAdminId, targetUserId, role) => {
  return changeAccountField({
    actingAdminId,
    targetUserId,
    field: "role",
    value: role,
  });
};

exports.updateUserStatus = async (actingAdminId, targetUserId, status) => {
  return changeAccountField({
    actingAdminId,
    targetUserId,
    field: "status",
    value: status,
  });
};
