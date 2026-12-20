
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    fileName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    fileType: {
      type: String,
      enum: ["pdf", "docx", "txt"],
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
      min: 1,
    },

    storageReference: {
      type: String,
      required: true,
      select: false,
    },

    processingStatus: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
      required: true,
    },

    processingError: {
      type: String,
      default: null,
      maxlength: 500,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      required: true,
    },

    deletedAt: {
      type: Date,
      default: null,
    },

    deletedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

documentSchema.index({
  ownerId: 1,
  isDeleted: 1,
});

documentSchema.index({
  processingStatus: 1,
});

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
