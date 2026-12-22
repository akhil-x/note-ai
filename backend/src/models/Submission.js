const mongoose = require("mongoose");
const answerSchema = new mongoose.Schema({ questionId: { type: mongoose.Schema.Types.ObjectId, required: true }, answer: { type: String, default: "", maxlength: 12000 } }, { _id: false });
const evaluationSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
  estimatedMarks: { type: Number, required: true, min: 0 },
  maxMarks: { type: Number, required: true, min: 0 },
  feedback: { type: String, default: "" },
  keywordCoverage: { type: Number, min: 0, max: 100 },
  method: { type: String, default: "Gemini rubric-based semantic evaluation" },
  provider: { type: String, default: "Google Gemini" },
  model: { type: String, default: "" },
  strengths: { type: [String], default: [] },
  missingConcepts: { type: [String], default: [] },
  inaccuracies: { type: [String], default: [] },
  criteria: [{
    criterion: { type: String, required: true },
    awarded_marks: { type: Number, min: 0, required: true },
    max_marks: { type: Number, min: 0, required: true },
    explanation: { type: String, default: "" }
  }],
}, { _id: false });
const submissionSchema = new mongoose.Schema({
  assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assessment", required: true, index: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  answers: { type: [answerSchema], default: [] },
  status: { type: String, enum: ["submitted", "evaluated", "finalized", "released"], default: "submitted" },
  submittedAt: { type: Date, default: Date.now },
  evaluations: { type: [evaluationSchema], default: [] },
  estimatedTotal: { type: Number, default: null },
  finalMarks: { type: Number, default: null },
  teacherFeedback: { type: String, default: "" },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  reviewedAt: { type: Date, default: null },
  releasedAt: { type: Date, default: null },
}, { timestamps: true, versionKey: false });
submissionSchema.index({ assessmentId: 1, studentId: 1 }, { unique: true });
module.exports = mongoose.model("Submission", submissionSchema);
