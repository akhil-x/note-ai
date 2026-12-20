
const express = require("express");

const {
  uploadDocument,
  getDocuments,
  getDocumentById,
  getDocumentStatus,
  deleteDocument,
} = require("../controllers/document.controller");

const {
  generateDocumentSummary,
  generateDocumentKeywords,
  generateDocumentPracticeQuestions,
  answerDocumentQuestionController,
  getDocumentMaterials,
} = require("../controllers/learning.controller");

const {
  authenticate,
  authorizeRoles,
} = require("../middleware/auth.middleware");

const uploadDocumentFile = require("../middleware/upload.middleware");

const router = express.Router();

// All document routes require authentication.
router.use(authenticate);

// Only students and teachers can access document management.
router.use(authorizeRoles("student", "teacher"));

// Upload a document.
router.post(
  "/",
  uploadDocumentFile.single("file"),
  uploadDocument
);

// List documents.
router.get("/", getDocuments);

// Generate a document summary.
router.post(
  "/:documentId/summaries",
  generateDocumentSummary
);

// Generate document keywords and concepts.
router.post(
  "/:documentId/keywords",
  generateDocumentKeywords
);

// Generate document practice questions.
router.post(
  "/:documentId/practice-questions",
  generateDocumentPracticeQuestions
);

// Ask a question about an uploaded document.
router.post(
  "/:documentId/qa",
  answerDocumentQuestionController
);

// Retrieve generated learning materials.
router.get(
  "/:documentId/materials",
  getDocumentMaterials
);

// Document processing status.
router.get("/:documentId/status", getDocumentStatus);

// Retrieve document metadata.
router.get("/:documentId", getDocumentById);

// Soft-delete a document.
router.delete("/:documentId", deleteDocument);

module.exports = router;
