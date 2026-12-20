
const path = require("path");
const mongoose = require("mongoose");

const Document = require("../models/Document");
const ProcessedContent = require("../models/ProcessedContent");

const {
  saveOriginal,
  saveExtractedText,
} = require("../services/documentStorage.service");

const {
  extractDocument,
} = require("../services/documentProcessing.service");

const MIME_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  txt: "text/plain",
};

const getFileType = (fileName) => {
  const extension = path.extname(fileName).toLowerCase();

  const extensions = {
    ".pdf": "pdf",
    ".docx": "docx",
    ".txt": "txt",
  };

  return extensions[extension] || null;
};

const getSafeDocument = (document) => ({
  id: document._id,
  fileName: document.fileName,
  description: document.description,
  fileType: MIME_TYPES[document.fileType],
  fileSize: document.fileSize,
  processingStatus: document.processingStatus,
  processingError: document.processingError || null,
  uploadedAt: document.uploadedAt,
  createdAt: document.createdAt,
  updatedAt: document.updatedAt,
});

// Upload and process a document.
const uploadDocument = async (req, res) => {
  let storageReference = null;
  let documentRecord = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a document to upload.",
      });
    }

    const fileType = getFileType(req.file.originalname);

    if (!fileType || req.file.mimetype !== MIME_TYPES[fileType]) {
      return res.status(400).json({
        success: false,
        message: "The uploaded file format is not supported or does not match its extension.",
      });
    }

    const description =
      typeof req.body.description === "string"
        ? req.body.description.trim()
        : "";

    if (description.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Description cannot exceed 500 characters.",
      });
    }

    const fileName = path
      .basename(req.file.originalname.replace(/\\/g, "/"))
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .trim();

    if (!fileName || fileName.length > 255) {
      return res.status(400).json({
        success: false,
        message: "Invalid filename.",
      });
    }

    // Store the original file using a generated private storage key.
    storageReference = await saveOriginal(
      req.file.buffer,
      fileType
    );

    documentRecord = await Document.create({
      ownerId: req.user._id,
      fileName,
      description,
      fileType,
      fileSize: req.file.size,
      storageReference,
      processingStatus: "processing",
    });

    let extraction;

    try {
      extraction = await extractDocument(
        req.file.buffer,
        fileType
      );
    } catch (error) {
      const safeError =
        error.message || "Document text extraction failed.";

      await ProcessedContent.create({
        documentId: documentRecord._id,
        processingMethod: fileType,
        processingStatus: "failed",
        processedAt: null,
      });

      documentRecord.processingStatus = "failed";
      documentRecord.processingError = safeError;
      await documentRecord.save();

      return res.status(201).json({
        success: true,
        message: "Document uploaded, but text extraction failed.",
        data: {
          document: getSafeDocument(documentRecord),
        },
      });
    }

    const textStorageReference = await saveExtractedText(
      extraction.text
    );

    await ProcessedContent.create({
      documentId: documentRecord._id,
      textStorageReference,
      processingMethod: extraction.processingMethod,
      processingStatus: "completed",
      pageCount: extraction.pageCount,
      processedAt: new Date(),
    });

    documentRecord.processingStatus = "completed";
    documentRecord.processingError = null;

    await documentRecord.save();

    return res.status(201).json({
      success: true,
      message: "Document uploaded and processed successfully.",
      data: {
        document: getSafeDocument(documentRecord),
      },
    });
  } catch (error) {
    console.error("Document upload error:", error.message);

    // Remove the original file if the database operation failed
    // before a document record was successfully created.
    if (storageReference && !documentRecord) {
      try {
        const { deleteStoredFile } = require(
          "../services/documentStorage.service"
        );

        await deleteStoredFile(storageReference);
      } catch (cleanupError) {
        console.error("Storage cleanup error:", cleanupError.message);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Unable to upload document. Please try again.",
    });
  }
};

// List only the authenticated user's documents.
const getDocuments = async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20)
    );

    const allowedStatuses = [
      "pending",
      "processing",
      "completed",
      "failed",
    ];

    const filter = {
      ownerId: req.user._id,
      isDeleted: false,
    };

    if (req.query.processingStatus) {
      if (!allowedStatuses.includes(req.query.processingStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid processing status filter.",
        });
      }

      filter.processingStatus = req.query.processingStatus;
    }

    const allowedSortFields = [
      "uploadedAt",
      "fileName",
      "fileSize",
    ];

    const sortBy = allowedSortFields.includes(req.query.sortBy)
      ? req.query.sortBy
      : "uploadedAt";

    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

    const [documents, totalItems] = await Promise.all([
      Document.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip((page - 1) * limit)
        .limit(limit),

      Document.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Documents retrieved successfully.",
      data: {
        items: documents.map(getSafeDocument),
        pagination: {
          page,
          limit,
          totalItems,
          totalPages: Math.ceil(totalItems / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get documents error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve documents.",
    });
  }
};

// Get one document owned by the authenticated user.
const getDocumentById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.documentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID.",
      });
    }

    const document = await Document.findOne({
      _id: req.params.documentId,
      ownerId: req.user._id,
      isDeleted: false,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Document retrieved successfully.",
      data: {
        document: getSafeDocument(document),
      },
    });
  } catch (error) {
    console.error("Get document error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve document.",
    });
  }
};

// Get document processing status.
const getDocumentStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.documentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID.",
      });
    }

    const document = await Document.findOne({
      _id: req.params.documentId,
      ownerId: req.user._id,
      isDeleted: false,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    const processedContent = await ProcessedContent.findOne({
      documentId: document._id,
    });

    return res.status(200).json({
      success: true,
      message: "Document status retrieved successfully.",
      data: {
        documentId: document._id,
        processingStatus: document.processingStatus,
        processingError: document.processingError,
        pageCount: processedContent?.pageCount ?? null,
        processedAt: processedContent?.processedAt ?? null,
      },
    });
  } catch (error) {
    console.error("Document status error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve document status.",
    });
  }
};

// Soft-delete a document.
const deleteDocument = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.documentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID.",
      });
    }

    const document = await Document.findOneAndUpdate(
      {
        _id: req.params.documentId,
        ownerId: req.user._id,
        isDeleted: false,
      },
      {
        $set: {
          isDeleted: true,
          deletedAt: new Date(),
          deletedBy: req.user._id,
        },
      },
      {
        returnDocument: "after",
      }
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Document deletion request completed.",
      data: {
        documentId: document._id,
        isDeleted: true,
      },
    });
  } catch (error) {
    console.error("Delete document error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete document.",
    });
  }
};

module.exports = {
  uploadDocument,
  getDocuments,
  getDocumentById,
  getDocumentStatus,
  deleteDocument,
};
