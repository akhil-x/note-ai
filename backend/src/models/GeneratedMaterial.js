
const mongoose = require("mongoose");

const generatedMaterialSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    materialType: {
      type: String,
      enum: [
        "summary",
        "keywords",
        "concepts",
        "practice_questions",
        "qa_answer",
      ],
      required: true,
    },

    content: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    sourceReferences: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    generationStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
      required: true,
    },

    modelMetadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

generatedMaterialSchema.index({
  userId: 1,
  documentId: 1,
  createdAt: -1,
});

generatedMaterialSchema.index({
  documentId: 1,
  materialType: 1,
});

module.exports = mongoose.model(
  "GeneratedMaterial",
  generatedMaterialSchema
);
