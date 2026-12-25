const express = require("express");
const {
  authenticate,
  authorizeRoles,
} = require("../middleware/auth.middleware");

const controller = require("../controllers/report.controller");

const router = express.Router();

router.use(authenticate);

// Student: only their own released results.
router.get(
  "/student",
  authorizeRoles("student"),
  controller.getStudentResults
);

// Teacher: authorised performance reports.
router.get(
  "/teacher/overview",
  authorizeRoles("teacher"),
  controller.getTeacherOverview
);

router.get(
  "/teacher/assessments/:assessmentId",
  authorizeRoles("teacher"),
  controller.getTeacherAssessmentReport
);

router.get(
  "/teacher/students/:studentId",
  authorizeRoles("teacher"),
  controller.getTeacherStudentPerformance
);

module.exports = router;
