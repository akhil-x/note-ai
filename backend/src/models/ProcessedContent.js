
const mongoose = require("mongoose");

const processedContentSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
      unique: true,
    },

    extractedText: {
      type: String,
      default: undefined,
      select: false,
    },

    textStorageReference: {
      type: String,
      default: null,
      select: false,
    },

    processingMethod: {
      type: String,
      required: true,
    },

    processingStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
      required: true,
    },

    pageCount: {
      type: Number,
      min: 0,
      default: null,
    },

    processedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const ProcessedContent = mongoose.model(
  "ProcessedContent",
  processedContentSchema
);

module.exports = ProcessedContent;
