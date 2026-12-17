
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Session = require("../models/Session");

const ACCESS_TOKEN_EXPIRY = "15m";
const SESSION_DURATION_DAYS = 7;

const generateAccessToken = (user, sessionId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return jwt.sign(
    {
      sub: user._id.toString(),
      sid: sessionId.toString(),
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRY,
      issuer: "note-ai-api",
      audience: "note-ai-client",
    }
  );
};

const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// Register a student account.
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2 || normalizedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must contain between 2 and 100 characters.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      normalizedEmail.length > 254 ||
      !emailRegex.test(normalizedEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const passwordBytes = Buffer.byteLength(password, "utf8");

    if (password.length < 8 || passwordBytes > 72) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least 8 characters and no more than 72 UTF-8 bytes.",
      });
    }

    const restrictedFields = [
      "role",
      "status",
      "passwordHash",
      "_id",
      "isAdmin",
      "isAdministrator",
    ];

    if (
      restrictedFields.some((field) =>
        Object.prototype.hasOwnProperty.call(req.body, field)
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "You cannot set restricted account fields.",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      passwordHash,
      role: "student",
    });

    return res.status(201).json({
      success: true,
      message: "Account registration received.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
        },
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid account information.",
      });
    }

    console.error("Registration error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to register account. Please try again later.",
    });
  }
};

// Login and create a MongoDB session.
const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+passwordHash");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your account is not active. Please contact support.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    user.lastLoginAt = new Date();
    await user.save();

    const refreshToken = generateRefreshToken();

    const expiresAt = new Date(
      Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000
    );

    const session = await Session.create({
      userId: user._id,
      refreshTokenHash: hashRefreshToken(refreshToken),
      expiresAt,
      userAgent: req.get("user-agent") || null,
      ipAddress: req.ip || null,
    });

    const accessToken = generateAccessToken(user, session._id);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        accessToken,
        refreshToken,
        tokenType: "Bearer",
        expiresIn: 900,
        sessionExpiresAt: expiresAt,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to log in. Please try again later.",
    });
  }
};

// Refresh access token and rotate refresh token.
const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body || {};

    if (
      typeof refreshToken !== "string" ||
      !refreshToken.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Refresh token is required.",
      });
    }

    const newRefreshToken = generateRefreshToken();
    const now = new Date();

    const session = await Session.findOneAndUpdate(
      {
        refreshTokenHash: hashRefreshToken(refreshToken),
        revokedAt: null,
        expiresAt: { $gt: now },
      },
      {
        $set: {
          refreshTokenHash: hashRefreshToken(newRefreshToken),
          lastUsedAt: now,
        },
      },
      {
        returnDocument: "after",
      }
    );

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired refresh token. Please log in again.",
      });
    }

    const user = await User.findById(session.userId);

    if (!user || user.status !== "active") {
      session.revokedAt = now;
      await session.save();

      return res.status(403).json({
        success: false,
        message: "Your account is not active.",
      });
    }

    const accessToken = generateAccessToken(user, session._id);

    return res.status(200).json({
      success: true,
      message: "Access token refreshed successfully.",
      data: {
        accessToken,
        refreshToken: newRefreshToken,
        tokenType: "Bearer",
        expiresIn: 900,
      },
    });
  } catch (error) {
    console.error("Token refresh error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to refresh authentication token.",
    });
  }
};

// Revoke MongoDB session during logout.
const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body || {};

    if (
      typeof refreshToken !== "string" ||
      !refreshToken.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Refresh token is required.",
      });
    }

    await Session.findOneAndUpdate(
      {
        refreshTokenHash: hashRefreshToken(refreshToken),
        revokedAt: null,
      },
      {
        $set: {
          revokedAt: new Date(),
        },
      }
    );

    return res.status(200).json({
      success: true,
      message: "Logout successful.",
    });
  } catch (error) {
    console.error("Logout error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to log out. Please try again.",
    });
  }
};

// Get authenticated user profile.
const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "User profile retrieved successfully.",
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        status: req.user.status,
        lastLoginAt: req.user.lastLoginAt,
        createdAt: req.user.createdAt,
      },
    },
  });
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  getMe,
};
