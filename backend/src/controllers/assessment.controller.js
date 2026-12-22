const mongoose = require("mongoose");
const Assessment = require("../models/Assessment");
const Submission = require("../models/Submission");
const User = require("../models/User");

const validId = id => mongoose.isValidObjectId(id);
const fail = (res, status, message) => res.status(status).json({ success: false, message });
const totalMarks = questions => questions.reduce((sum, q) => sum + Number(q.maxMarks), 0);

function cleanAssessment(a, includeKeys = false) {
  const obj = a.toObject ? a.toObject() : a;
  if (!includeKeys) obj.questions = obj.questions.map(({ _id, prompt, maxMarks }) => ({ _id, prompt, maxMarks }));
  return obj;
}

exports.listAssignableStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student", status: "active" }).select("name email").sort({ name: 1 }).lean();
    return res.json({ success: true, data: { students } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load student accounts."); }
};

exports.createAssessment = async (req, res) => {
  try {
    const { title, instructions = "", questions, studentIds = [], availableFrom = null, dueAt = null } = req.body || {};
    if (!title?.trim() || !Array.isArray(questions) || !questions.length) return fail(res, 400, "Title and at least one question are required.");
    if (questions.length > 50) return fail(res, 400, "An assessment can contain at most 50 questions.");
    const normalized = questions.map(q => ({ prompt: String(q.prompt || "").trim(), maxMarks: Number(q.maxMarks), referenceAnswer: String(q.referenceAnswer || "").trim(), rubric: String(q.rubric || "").trim() }));
    if (normalized.some(q => !q.prompt || !q.referenceAnswer || !Number.isFinite(q.maxMarks) || q.maxMarks <= 0)) return fail(res, 400, "Each question needs a prompt, positive maximum marks and a reference answer.");
    if (!Array.isArray(studentIds) || studentIds.some(id => !validId(id))) return fail(res, 400, "Student IDs are invalid.");
    const uniqueIds = [...new Set(studentIds.map(String))];
    if (uniqueIds.length) {
      const count = await User.countDocuments({ _id: { $in: uniqueIds }, role: "student", status: "active" });
      if (count !== uniqueIds.length) return fail(res, 400, "One or more selected accounts are not active student accounts.");
    }
    const assessment = await Assessment.create({ title: title.trim(), instructions, questions: normalized, teacherId: req.user._id, assignedStudentIds: uniqueIds, availableFrom, dueAt });
    return res.status(201).json({ success: true, data: { assessment: cleanAssessment(assessment, true), totalMarks: totalMarks(assessment.questions) } });
  } catch (e) { console.error("Create assessment:", e); return fail(res, 500, "Unable to create assessment."); }
};

exports.listTeacherAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ teacherId: req.user._id }).sort({ updatedAt: -1 }).lean();
    const ids = assessments.map(a => a._id);
    const counts = await Submission.aggregate([{ $match: { assessmentId: { $in: ids } } }, { $group: { _id: "$assessmentId", count: { $sum: 1 } } }]);
    const map = new Map(counts.map(x => [String(x._id), x.count]));
    return res.json({ success: true, data: { assessments: assessments.map(a => ({ ...cleanAssessment(a, true), totalMarks: totalMarks(a.questions), submissionCount: map.get(String(a._id)) || 0 })) } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load assessments."); }
};

exports.publishAssessment = async (req, res) => {
  try {
    const { studentIds } = req.body || {};
    if (!validId(req.params.assessmentId)) return fail(res, 400, "Invalid assessment ID.");
    const a = await Assessment.findOne({ _id: req.params.assessmentId, teacherId: req.user._id });
    if (!a) return fail(res, 404, "Assessment not found.");
    const ids = studentIds === undefined ? a.assignedStudentIds.map(String) : studentIds;
    if (!Array.isArray(ids) || !ids.length || ids.some(id => !validId(id))) return fail(res, 400, "Select at least one valid student before publishing.");
    const unique = [...new Set(ids.map(String))];
    const count = await User.countDocuments({ _id: { $in: unique }, role: "student", status: "active" });
    if (count !== unique.length) return fail(res, 400, "One or more selected accounts are not active students.");
    a.assignedStudentIds = unique;
    a.status = "published";
    a.publishedAt = new Date();
    await a.save();
    return res.json({ success: true, message: "Assessment published and assigned.", data: { assessment: cleanAssessment(a, true) } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to publish assessment."); }
};

exports.listStudentAssessments = async (req, res) => {
  try {
    const items = await Assessment.find({ status: "published", assignedStudentIds: req.user._id }).sort({ publishedAt: -1 }).lean();
    const submissions = await Submission.find({ studentId: req.user._id, assessmentId: { $in: items.map(x => x._id) } }).select("assessmentId status submittedAt finalMarks releasedAt").lean();
    const byId = new Map(submissions.map(s => [String(s.assessmentId), s]));
    return res.json({ success: true, data: { assessments: items.map(a => ({ _id: a._id, title: a.title, instructions: a.instructions, questions: a.questions.map(({ _id, prompt, maxMarks }) => ({ _id, prompt, maxMarks })), totalMarks: totalMarks(a.questions), publishedAt: a.publishedAt, availableFrom: a.availableFrom, dueAt: a.dueAt, submission: byId.get(String(a._id)) || null })) } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load assigned assessments."); }
};

exports.getStudentAssessment = async (req, res) => {
  try {
    if (!validId(req.params.assessmentId)) return fail(res, 400, "Invalid assessment ID.");
    const a = await Assessment.findOne({ _id: req.params.assessmentId, status: "published", assignedStudentIds: req.user._id });
    if (!a) return fail(res, 404, "Assessment not found or not assigned to this account.");
    if (a.availableFrom && new Date(a.availableFrom) > new Date()) return fail(res, 403, "This assessment is not available yet.");
    return res.json({ success: true, data: { assessment: { _id: a._id, title: a.title, instructions: a.instructions, questions: a.questions.map(({ _id, prompt, maxMarks }) => ({ _id, prompt, maxMarks })), totalMarks: totalMarks(a.questions), dueAt: a.dueAt } } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load assessment."); }
};

exports.submitAssessment = async (req, res) => {
  try {
    if (!validId(req.params.assessmentId)) return fail(res, 400, "Invalid assessment ID.");
    const a = await Assessment.findOne({ _id: req.params.assessmentId, status: "published", assignedStudentIds: req.user._id });
    if (!a) return fail(res, 404, "Assessment not found or not assigned.");
    const now = new Date();
    if (a.availableFrom && now < a.availableFrom) return fail(res, 403, "Assessment is not available yet.");
    if (a.dueAt && now > a.dueAt) return fail(res, 403, "The submission deadline has passed.");
    const answers = req.body?.answers;
    if (!Array.isArray(answers)) return fail(res, 400, "Answers must be provided as an array.");
    const normalized = a.questions.map(q => {
      const submitted = answers.find(x => String(x.questionId) === String(q._id));
      return { questionId: q._id, answer: String(submitted?.answer || "").trim() };
    });
    if (normalized.some(x => !x.answer)) return fail(res, 400, "Please answer every question before submitting.");
    const submission = await Submission.findOneAndUpdate({ assessmentId: a._id, studentId: req.user._id }, { $setOnInsert: { assessmentId: a._id, studentId: req.user._id }, $set: { answers: normalized, status: "submitted", submittedAt: now, evaluations: [], estimatedTotal: null, finalMarks: null, teacherFeedback: "", reviewedBy: null, reviewedAt: null, releasedAt: null } }, { new: true, upsert: true, runValidators: true });
    return res.status(201).json({ success: true, message: "Assessment submitted successfully.", data: { submission: { id: submission._id, status: submission.status, submittedAt: submission.submittedAt } } });
  } catch (e) { console.error("Submit assessment:", e); return fail(res, 500, "Unable to submit assessment."); }
};

// Transparent baseline evaluator: compares meaningful reference-answer terms. It is an estimate only, not semantic-model scoring.
function scoreAnswer(answer, reference, rubric, max) {
  const words = s => (String(s).toLowerCase().match(/[a-z0-9][a-z0-9-]{2,}/g) || []).filter(w => !new Set(["the","and","for","that","with","this","from","are","was","were","has","have","into","when","which","their","they","then","than","also","can","will","would","should","about","using","used","use","such","these","those","not","but","its","our","your"]).has(w));
  const ref = [...new Set(words(reference + " " + rubric))];
  const ans = new Set(words(answer));
  const covered = ref.filter(w => ans.has(w)).length;
  const coverage = ref.length ? covered / ref.length : 0;
  const lengthFactor = Math.min(1, words(answer).length / Math.max(12, ref.length * 0.55));
  const ratio = Math.max(0, Math.min(1, coverage * 0.8 + lengthFactor * 0.2));
  const marks = Math.round(max * ratio * 2) / 2;
  return { estimatedMarks: marks, maxMarks: max, keywordCoverage: Math.round(coverage * 100), feedback: coverage >= .75 ? "Strong reference-term coverage. Teacher review is still required." : coverage >= .4 ? "Some key reference terms are present. Review accuracy and completeness." : "Limited reference-term coverage. Check whether important concepts are missing." };
}

exports.evaluateSubmission = async (req, res) => {
  try {
    if (!validId(req.params.submissionId)) return fail(res, 400, "Invalid submission ID.");
    const s = await Submission.findById(req.params.submissionId);
    if (!s) return fail(res, 404, "Submission not found.");
    const a = await Assessment.findOne({ _id: s.assessmentId, teacherId: req.user._id });
    if (!a) return fail(res, 404, "Submission not found for this teacher.");
    if (s.status === "finalized" || s.status === "released") return fail(res, 409, "Finalized submissions cannot be re-evaluated.");
    const evaluations = a.questions.map(q => {
      const answer = s.answers.find(x => String(x.questionId) === String(q._id))?.answer || "";
      return { questionId: q._id, ...scoreAnswer(answer, q.referenceAnswer, q.rubric, q.maxMarks) };
    });
    s.evaluations = evaluations;
    s.estimatedTotal = evaluations.reduce((sum, x) => sum + x.estimatedMarks, 0);
    s.status = "evaluated";
    await s.save();
    return res.json({ success: true, message: "Estimated marks generated. Teacher review is required.", data: { estimatedTotal: s.estimatedTotal, evaluations, status: s.status, evaluationNotice: "Baseline keyword-coverage heuristic; not semantic similarity or an official mark." } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to evaluate submission."); }
};

exports.listAssessmentSubmissions = async (req, res) => {
  try {
    if (!validId(req.params.assessmentId)) return fail(res, 400, "Invalid assessment ID.");
    const a = await Assessment.findOne({ _id: req.params.assessmentId, teacherId: req.user._id });
    if (!a) return fail(res, 404, "Assessment not found.");
    const submissions = await Submission.find({ assessmentId: a._id }).populate("studentId", "name email").sort({ submittedAt: -1 });
    return res.json({ success: true, data: { submissions: submissions.map(s => ({ _id: s._id, student: s.studentId, answers: s.answers, status: s.status, submittedAt: s.submittedAt, evaluations: s.evaluations, estimatedTotal: s.estimatedTotal, finalMarks: s.finalMarks, teacherFeedback: s.teacherFeedback })) } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load submissions."); }
};

exports.finalizeSubmission = async (req, res) => {
  try {
    if (!validId(req.params.submissionId)) return fail(res, 400, "Invalid submission ID.");
    const s = await Submission.findById(req.params.submissionId);
    if (!s) return fail(res, 404, "Submission not found.");
    const a = await Assessment.findOne({ _id: s.assessmentId, teacherId: req.user._id });
    if (!a) return fail(res, 404, "Submission not found for this teacher.");
    if (!Array.isArray(s.evaluations) || !s.evaluations.length) return fail(res, 409, "Generate an estimate before finalizing marks.");
    const finalMarks = Number(req.body?.finalMarks);
    const max = totalMarks(a.questions);
    if (!Number.isFinite(finalMarks) || finalMarks < 0 || finalMarks > max) return fail(res, 400, `Final marks must be between 0 and ${max}.`);
    s.finalMarks = finalMarks;
    s.teacherFeedback = String(req.body?.teacherFeedback || "").trim().slice(0, 10000);
    s.reviewedBy = req.user._id;
    s.reviewedAt = new Date();
    s.status = "finalized";
    await s.save();
    return res.json({ success: true, message: "Teacher-final marks saved separately from the AI estimate.", data: { finalMarks: s.finalMarks, estimatedTotal: s.estimatedTotal, status: s.status } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to finalize marks."); }
};

exports.releaseSubmission = async (req, res) => {
  try {
    if (!validId(req.params.submissionId)) return fail(res, 400, "Invalid submission ID.");
    const s = await Submission.findById(req.params.submissionId);
    if (!s) return fail(res, 404, "Submission not found.");
    const a = await Assessment.findOne({ _id: s.assessmentId, teacherId: req.user._id });
    if (!a) return fail(res, 404, "Submission not found for this teacher.");
    if (s.status !== "finalized") return fail(res, 409, "Finalize teacher marks before releasing results.");
    s.status = "released"; s.releasedAt = new Date(); await s.save();
    return res.json({ success: true, message: "Result released to student." });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to release result."); }
};

exports.getStudentResult = async (req, res) => {
  try {
    if (!validId(req.params.assessmentId)) return fail(res, 400, "Invalid assessment ID.");
    const s = await Submission.findOne({ assessmentId: req.params.assessmentId, studentId: req.user._id, status: "released" }).select("assessmentId status submittedAt finalMarks teacherFeedback releasedAt");
    if (!s) return fail(res, 404, "Released result not found.");
    const a = await Assessment.findById(s.assessmentId).select("title questions.maxMarks");
    return res.json({ success: true, data: { result: { title: a.title, finalMarks: s.finalMarks, totalMarks: a.questions.reduce((sum, q) => sum + q.maxMarks, 0), teacherFeedback: s.teacherFeedback, submittedAt: s.submittedAt, releasedAt: s.releasedAt } } });
  } catch (e) { console.error(e); return fail(res, 500, "Unable to load result."); }
};
