const mongoose = require("mongoose");
const questionSchema = new mongoose.Schema({
  prompt: { type: String, required: true, trim: true, maxlength: 5000 },
  maxMarks: { type: Number, required: true, min: 0.5, max: 1000 },
  referenceAnswer: { type: String, required: true, trim: true, maxlength: 12000 },
  rubric: { type: String, default: "", maxlength: 5000 },
}, { _id: true });
const assessmentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  instructions: { type: String, default: "", maxlength: 10000 },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  questions: { type: [questionSchema], validate: v => v.length > 0 },
  assignedStudentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
  publishedAt: { type: Date, default: null },
  availableFrom: { type: Date, default: null },
  dueAt: { type: Date, default: null },
}, { timestamps: true, versionKey: false });
assessmentSchema.index({ assignedStudentIds: 1, status: 1 });
module.exports = mongoose.model("Assessment", assessmentSchema);
