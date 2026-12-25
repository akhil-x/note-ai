const mongoose = require("mongoose");
const reportService = require("../services/report.service");

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

const validId = id => mongoose.isValidObjectId(id);

// ------------------------------------------------------------
// STUDENT REPORTS
// ------------------------------------------------------------

exports.getStudentResults = async (req, res) => {
  try {
    const data = await reportService.getStudentResults(req.user._id);

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Student reports error:", error);

    return fail(res, 500, "Unable to load your results.");
  }
};

// ------------------------------------------------------------
// TEACHER OVERVIEW
// ------------------------------------------------------------

exports.getTeacherOverview = async (req, res) => {
  try {
    const data = await reportService.getTeacherOverview(req.user._id);

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Teacher report overview error:", error);

    return fail(res, 500, "Unable to load the performance overview.");
  }
};

// ------------------------------------------------------------
// TEACHER ASSESSMENT REPORT
// ------------------------------------------------------------

exports.getTeacherAssessmentReport = async (req, res) => {
  try {
    const { assessmentId } = req.params;

    if (!validId(assessmentId)) {
      return fail(res, 400, "Invalid assessment ID.");
    }

    const data = await reportService.getTeacherAssessmentReport(
      req.user._id,
      assessmentId
    );

    if (!data) {
      return fail(res, 404, "Assessment not found.");
    }

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Teacher assessment report error:", error);

    return fail(res, 500, "Unable to load the assessment report.");
  }
};

// ------------------------------------------------------------
// TEACHER STUDENT PERFORMANCE
// ------------------------------------------------------------

exports.getTeacherStudentPerformance = async (req, res) => {
  try {
    const { studentId } = req.params;

    if (!validId(studentId)) {
      return fail(res, 400, "Invalid student ID.");
    }

    const data = await reportService.getTeacherStudentPerformance(
      req.user._id,
      studentId
    );

    if (!data) {
      return fail(res, 404, "Student not found.");
    }

    if (data.summary.assignedAssessmentCount === 0) {
      return fail(
        res,
        404,
        "No assessment records are available for this student under your account."
      );
    }

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Teacher student performance error:", error);

    return fail(res, 500, "Unable to load student performance.");
  }
};
