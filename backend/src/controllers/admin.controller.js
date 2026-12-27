const adminService = require("../services/admin.service");

const fail = (res, status, message) =>
  res.status(status).json({
    success: false,
    message,
  });

const ROLES = ["student", "teacher", "admin"];
const STATUSES = ["active", "inactive", "suspended"];

function parsePositiveInteger(value, fallback, maximum) {
  if (value === undefined) return fallback;

  if (!/^\d+$/.test(String(value))) return null;

  const parsed = Number(value);

  if (!Number.isSafeInteger(parsed) || parsed < 1) return null;

  return maximum ? Math.min(parsed, maximum) : parsed;
}

function handleError(res, error, fallbackMessage) {
  if (error.statusCode) {
    return fail(res, error.statusCode, error.message);
  }

  console.error(fallbackMessage, error);

  return fail(res, 500, fallbackMessage);
}

exports.listUsers = async (req, res) => {
  try {
    const page = parsePositiveInteger(req.query.page, 1);
    const limit = parsePositiveInteger(req.query.limit, 20, 100);

    if (!page || !limit) {
      return fail(res, 400, "Invalid pagination parameters.");
    }

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    if (search.length > 100) {
      return fail(res, 400, "Search text cannot exceed 100 characters.");
    }

    const role = req.query.role || "";
    const status = req.query.status || "";

    if (role && !ROLES.includes(role)) {
      return fail(res, 400, "Invalid role filter.");
    }

    if (status && !STATUSES.includes(status)) {
      return fail(res, 400, "Invalid status filter.");
    }

    const data = await adminService.listUsers({
      page,
      limit,
      search,
      role,
      status,
    });

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    return handleError(
      res,
      error,
      "Unable to load user accounts."
    );
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body || {};

    if (!STATUSES.includes(status)) {
      return fail(res, 400, "A valid account status is required.");
    }

    const user = await adminService.updateUserStatus(
      req.user._id,
      req.params.userId,
      status
    );

    return res.json({
      success: true,
      message: "Account status updated successfully.",
      data: { user },
    });
  } catch (error) {
    return handleError(
      res,
      error,
      "Unable to update account status."
    );
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body || {};

    if (!ROLES.includes(role)) {
      return fail(res, 400, "A valid account role is required.");
    }

    const user = await adminService.updateUserRole(
      req.user._id,
      req.params.userId,
      role
    );

    return res.json({
      success: true,
      message: "Account role updated successfully.",
      data: { user },
    });
  } catch (error) {
    return handleError(
      res,
      error,
      "Unable to update account role."
    );
  }
};
