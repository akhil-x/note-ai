const express = require("express");

const {
  authenticate,
  authorizeRoles,
} = require("../middleware/auth.middleware");

const controller = require("../controllers/admin.controller");

const router = express.Router();

// Every admin endpoint requires an authenticated administrator.
router.use(authenticate, authorizeRoles("admin"));

router.get("/users", controller.listUsers);

router.patch(
  "/users/:userId/status",
  controller.updateUserStatus
);

router.patch(
  "/users/:userId/role",
  controller.updateUserRole
);

module.exports = router;
