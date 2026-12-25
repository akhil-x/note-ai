const Assessment = require("../models/Assessment");
const Submission = require("../models/Submission");
const User = require("../models/User");

const hasFinalMarks = value =>
  value !== null &&
  value !== undefined &&
  !(typeof value === "string" && value.trim() === "") &&
  Number.isFinite(Number(value));

const calculateTotalMarks = questions =>
  (questions || []).reduce(
    (sum, question) => sum + Number(question.maxMarks || 0),
    0
  );

const calculateReleasedStats = submissions => {
  const released = submissions.filter(
    submission =>
      submission.status === "released" &&
      hasFinalMarks(submission.finalMarks)
  );

  const marks = released.map(submission => Number(submission.finalMarks));

  return {
    releasedCount: released.length,
    averageMarks: marks.length
      ? Number(
          (marks.reduce((sum, mark) => sum + mark, 0) / marks.length).toFixed(2)
        )
      : null,
    highestMarks: marks.length ? Math.max(...marks) : null,
    lowestMarks: marks.length ? Math.min(...marks) : null,
  };
};

// ------------------------------------------------------------
// STUDENT: RELEASED RESULTS HISTORY
// ------------------------------------------------------------

exports.getStudentResults = async studentId => {
  const submissions = await Submission.find({
    studentId,
    status: "released",
  })
    .sort({ releasedAt: -1 })
    .lean();

  const validSubmissions = submissions.filter(
    item => hasFinalMarks(item.finalMarks)
  );

  if (!validSubmissions.length) {
    return { results: [] };
  }

  const assessmentIds = validSubmissions.map(item => item.assessmentId);

  const assessments = await Assessment.find({
    _id: { $in: assessmentIds },
  })
    .select("title questions.maxMarks")
    .lean();

  const assessmentMap = new Map(
    assessments.map(item => [String(item._id), item])
  );

  const results = validSubmissions
    .map(submission => {
      const assessment = assessmentMap.get(String(submission.assessmentId));

      if (!assessment) return null;

      return {
        assessmentId: assessment._id,
        title: assessment.title,
        finalMarks: submission.finalMarks,
        totalMarks: calculateTotalMarks(assessment.questions),
        teacherFeedback: submission.teacherFeedback,
        submittedAt: submission.submittedAt,
        releasedAt: submission.releasedAt,
      };
    })
    .filter(Boolean);

  return { results };
};

// ------------------------------------------------------------
// TEACHER: PERFORMANCE OVERVIEW
// ------------------------------------------------------------

exports.getTeacherOverview = async teacherId => {
  const assessments = await Assessment.find({ teacherId })
    .select("title questions.maxMarks assignedStudentIds status")
    .lean();

  if (!assessments.length) {
    return {
      summary: {
        assessmentCount: 0,
        assignedStudentCount: 0,
        submissionCount: 0,
        releasedCount: 0,
        averageMarks: null,
        averagePercentage: null,
      },
      assessments: [],
    };
  }

  const assessmentIds = assessments.map(item => item._id);

  const submissions = await Submission.find({
    assessmentId: { $in: assessmentIds },
  })
    .select("assessmentId status finalMarks")
    .lean();

  const submissionsByAssessment = new Map();

  for (const submission of submissions) {
    const key = String(submission.assessmentId);

    if (!submissionsByAssessment.has(key)) {
      submissionsByAssessment.set(key, []);
    }

    submissionsByAssessment.get(key).push(submission);
  }

  const uniqueAssignedStudents = new Set();

  let releasedMarksTotal = 0;
  let releasedMaxMarksTotal = 0;
  let releasedCount = 0;

  const assessmentReports = assessments.map(assessment => {
    const items =
      submissionsByAssessment.get(String(assessment._id)) || [];

    const totalMarks = calculateTotalMarks(assessment.questions);
    const releasedStats = calculateReleasedStats(items);

    assessment.assignedStudentIds.forEach(id => {
      uniqueAssignedStudents.add(String(id));
    });

    for (const item of items) {
      if (
        item.status === "released" &&
        hasFinalMarks(item.finalMarks)
      ) {
        releasedMarksTotal += Number(item.finalMarks);
        releasedMaxMarksTotal += totalMarks;
        releasedCount += 1;
      }
    }

    return {
      assessmentId: assessment._id,
      title: assessment.title,
      status: assessment.status,
      totalMarks,
      assignedStudentCount: assessment.assignedStudentIds.length,
      submissionCount: items.length,
      evaluatedCount: items.filter(
        item => item.status === "evaluated"
      ).length,
      finalizedCount: items.filter(
        item => item.status === "finalized"
      ).length,
      releasedCount: releasedStats.releasedCount,
      averageMarks: releasedStats.averageMarks,
    };
  });

  return {
    summary: {
      assessmentCount: assessments.length,
      assignedStudentCount: uniqueAssignedStudents.size,
      submissionCount: submissions.length,
      releasedCount,
      averageMarks: releasedCount
        ? Number((releasedMarksTotal / releasedCount).toFixed(2))
        : null,
      averagePercentage: releasedMaxMarksTotal
        ? Number(
            ((releasedMarksTotal / releasedMaxMarksTotal) * 100).toFixed(2)
          )
        : null,
    },
    assessments: assessmentReports,
  };
};

// ------------------------------------------------------------
// TEACHER: INDIVIDUAL ASSESSMENT REPORT
// ------------------------------------------------------------

exports.getTeacherAssessmentReport = async (teacherId, assessmentId) => {
  const assessment = await Assessment.findOne({
    _id: assessmentId,
    teacherId,
  }).lean();

  if (!assessment) return null;

  const totalMarks = calculateTotalMarks(assessment.questions);

  const submissions = await Submission.find({
    assessmentId: assessment._id,
  })
    .populate("studentId", "name email")
    .sort({ submittedAt: -1 })
    .lean();

  const releasedStats = calculateReleasedStats(submissions);

  return {
    assessment: {
      _id: assessment._id,
      title: assessment.title,
      status: assessment.status,
      totalMarks,
      assignedStudentCount: assessment.assignedStudentIds.length,
    },
    summary: {
      submissionCount: submissions.length,
      submittedCount: submissions.filter(
        item => item.status === "submitted"
      ).length,
      evaluatedCount: submissions.filter(
        item => item.status === "evaluated"
      ).length,
      finalizedCount: submissions.filter(
        item => item.status === "finalized"
      ).length,
      releasedCount: releasedStats.releasedCount,
      averageMarks: releasedStats.averageMarks,
      highestMarks: releasedStats.highestMarks,
      lowestMarks: releasedStats.lowestMarks,
    },
    submissions: submissions.map(item => ({
      submissionId: item._id,
      student: item.studentId
        ? {
            id: item.studentId._id,
            name: item.studentId.name,
            email: item.studentId.email,
          }
        : null,
      status: item.status,
      submittedAt: item.submittedAt,
      estimatedTotal: item.estimatedTotal,
      finalMarks:
        item.status === "released" && hasFinalMarks(item.finalMarks)
          ? Number(item.finalMarks)
          : null,
      teacherFeedback:
        item.status === "released" && hasFinalMarks(item.finalMarks)
          ? item.teacherFeedback
          : "",
      releasedAt: item.releasedAt,
    })),
  };
};

// ------------------------------------------------------------
// TEACHER: INDIVIDUAL STUDENT PERFORMANCE
// ------------------------------------------------------------

exports.getTeacherStudentPerformance = async (teacherId, studentId) => {
  const student = await User.findOne({
    _id: studentId,
    role: "student",
  })
    .select("name email")
    .lean();

  if (!student) return null;

  const assessments = await Assessment.find({
    teacherId,
    assignedStudentIds: studentId,
  })
    .select("title questions.maxMarks")
    .lean();

  if (!assessments.length) {
    return {
      student,
      summary: {
        assignedAssessmentCount: 0,
        releasedResultCount: 0,
        averageMarks: null,
        averagePercentage: null,
      },
      results: [],
    };
  }

  const assessmentIds = assessments.map(item => item._id);

  const submissions = await Submission.find({
    studentId,
    assessmentId: { $in: assessmentIds },
    status: "released",
  })
    .sort({ releasedAt: -1 })
    .lean();

  const validSubmissions = submissions.filter(
    item => hasFinalMarks(item.finalMarks)
  );

  const assessmentMap = new Map(
    assessments.map(item => [String(item._id), item])
  );

  let marksTotal = 0;
  let percentageTotal = 0;

  const results = validSubmissions.map(submission => {
    const assessment = assessmentMap.get(String(submission.assessmentId));
    const totalMarks = calculateTotalMarks(assessment.questions);
    const finalMarks = Number(submission.finalMarks);

    marksTotal += finalMarks;

    percentageTotal += totalMarks > 0
      ? (finalMarks / totalMarks) * 100
      : 0;

    return {
      assessmentId: assessment._id,
      title: assessment.title,
      finalMarks,
      totalMarks,
      percentage: totalMarks > 0
        ? Number(((finalMarks / totalMarks) * 100).toFixed(2))
        : null,
      teacherFeedback: submission.teacherFeedback,
      submittedAt: submission.submittedAt,
      releasedAt: submission.releasedAt,
    };
  });

  return {
    student,
    summary: {
      assignedAssessmentCount: assessments.length,
      releasedResultCount: results.length,
      averageMarks: results.length
        ? Number((marksTotal / results.length).toFixed(2))
        : null,
      averagePercentage: results.length
        ? Number((percentageTotal / results.length).toFixed(2))
        : null,
    },
    results,
  };
};
