
const mongoose = require("mongoose");

const Document = require("../models/Document");
const ProcessedContent = require("../models/ProcessedContent");
const GeneratedMaterial = require("../models/GeneratedMaterial");

const {
  readExtractedText,
} = require("../services/documentStorage.service");

const {
  generateSummary,
  extractKeywords,
  generatePracticeQuestions,
  answerDocumentQuestion,
} = require("../services/ai.service");


const SUMMARY_LENGTHS = ["short", "medium", "long"];


// --------------------------------------------------
// SHARED DOCUMENT VALIDATION
// --------------------------------------------------

const getOwnedDocument = async (documentId, userId) => {
  if (!mongoose.isValidObjectId(documentId)) {
    return {
      error: {
        status: 400,
        message: "Invalid document ID.",
      },
    };
  }

  const document = await Document.findOne({
    _id: documentId,
    ownerId: userId,
    isDeleted: false,
  });

  if (!document) {
    return {
      error: {
        status: 404,
        message: "Document not found.",
      },
    };
  }

  return { document };
};


const getProcessedDocumentText = async (document) => {
  if (document.processingStatus !== "completed") {
    return {
      error: {
        status: 409,
        message:
          "The document has not completed text processing.",
      },
    };
  }

  const processedContent = await ProcessedContent.findOne({
    documentId: document._id,
    processingStatus: "completed",
  }).select("+textStorageReference");

  if (!processedContent?.textStorageReference) {
    return {
      error: {
        status: 404,
        message: "Processed document text was not found.",
      },
    };
  }

  const extractedText = await readExtractedText(
    processedContent.textStorageReference
  );

  if (
    typeof extractedText !== "string" ||
    extractedText.trim().length < 100
  ) {
    return {
      error: {
        status: 422,
        message:
          "The document does not contain enough extracted text for AI generation.",
      },
    };
  }

  if (extractedText.length > 100000) {
    return {
      error: {
        status: 413,
        message:
          "Document text exceeds the current AI processing limit.",
      },
    };
  }

  return { extractedText };
};


// --------------------------------------------------
// GENERATE DOCUMENT SUMMARY
// --------------------------------------------------

const generateDocumentSummary = async (req, res) => {
  let material = null;

  try {
    const { documentId } = req.params;

    const summaryLength =
      req.body?.summaryLength || "medium";

    if (!SUMMARY_LENGTHS.includes(summaryLength)) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid summary length. Choose short, medium or long.",
      });
    }

    const ownership = await getOwnedDocument(
      documentId,
      req.user._id
    );

    if (ownership.error) {
      return res.status(ownership.error.status).json({
        success: false,
        message: ownership.error.message,
      });
    }

    const textResult = await getProcessedDocumentText(
      ownership.document
    );

    if (textResult.error) {
      return res.status(textResult.error.status).json({
        success: false,
        message: textResult.error.message,
      });
    }

    const extractedText = textResult.extractedText;

    material = await GeneratedMaterial.create({
      documentId: ownership.document._id,
      userId: req.user._id,
      materialType: "summary",
      generationStatus: "pending",
      content: null,
      modelMetadata: {
        summaryLength,
      },
    });

    try {
      const result = await generateSummary({
        text: extractedText,
        summaryLength,
      });

      material.content = {
        summary: result.summary,
      };

      material.generationStatus = "completed";

      material.modelMetadata = {
        provider: "Hugging Face Transformers",
        model: result.model,
        device: result.device,
        summaryLength: result.summaryLength,
        inputCharacters: result.inputCharacters,
      };

      await material.save();

      return res.status(201).json({
        success: true,
        message: "Document summary generated successfully.",
        data: {
          material: {
            id: material._id,
            documentId: material.documentId,
            materialType: material.materialType,
            content: material.content,
            generationStatus: material.generationStatus,
            modelMetadata: material.modelMetadata,
            createdAt: material.createdAt,
          },
        },
      });

    } catch (aiError) {
      material.generationStatus = "failed";

      material.modelMetadata = {
        ...material.modelMetadata,
        error: aiError.message,
      };

      await material.save();

      throw aiError;
    }

  } catch (error) {
    console.error(
      "Document summary generation error:",
      error.message
    );

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Unable to generate document summary.",
    });
  }
};


// --------------------------------------------------
// GENERATE KEYWORDS AND CONCEPTS
// --------------------------------------------------

const generateDocumentKeywords = async (req, res) => {
  let keywordMaterial = null;
  let conceptMaterial = null;

  try {
    const { documentId } = req.params;

    const ownership = await getOwnedDocument(
      documentId,
      req.user._id
    );

    if (ownership.error) {
      return res.status(ownership.error.status).json({
        success: false,
        message: ownership.error.message,
      });
    }

    const textResult = await getProcessedDocumentText(
      ownership.document
    );

    if (textResult.error) {
      return res.status(textResult.error.status).json({
        success: false,
        message: textResult.error.message,
      });
    }

    const extractedText = textResult.extractedText;

    // Create both pending records before AI generation.
    [keywordMaterial, conceptMaterial] =
      await GeneratedMaterial.create([
        {
          documentId: ownership.document._id,
          userId: req.user._id,
          materialType: "keywords",
          generationStatus: "pending",
          content: null,
          modelMetadata: {
            provider: "YAKE",
          },
        },
        {
          documentId: ownership.document._id,
          userId: req.user._id,
          materialType: "concepts",
          generationStatus: "pending",
          content: null,
          modelMetadata: {
            provider: "YAKE",
          },
        },
      ]);

    try {
      const result = await extractKeywords({
        text: extractedText,
      });

      const metadata = {
        provider: result.provider,
        device: result.device,
        inputCharacters: result.inputCharacters,
      };

      keywordMaterial.content = {
        keywords: result.keywords,
      };

      keywordMaterial.generationStatus = "completed";

      keywordMaterial.modelMetadata = {
        ...metadata,
        keywordCount: result.keywordCount,
      };

      conceptMaterial.content = {
        concepts: result.concepts,
      };

      conceptMaterial.generationStatus = "completed";

      conceptMaterial.modelMetadata = {
        ...metadata,
        conceptCount: result.conceptCount,
      };

      await Promise.all([
        keywordMaterial.save(),
        conceptMaterial.save(),
      ]);

      return res.status(201).json({
        success: true,
        message:
          "Document keywords and concepts generated successfully.",
        data: {
          keywords: {
            id: keywordMaterial._id,
            materialType: keywordMaterial.materialType,
            content: keywordMaterial.content,
            generationStatus:
              keywordMaterial.generationStatus,
            modelMetadata: keywordMaterial.modelMetadata,
          },
          concepts: {
            id: conceptMaterial._id,
            materialType: conceptMaterial.materialType,
            content: conceptMaterial.content,
            generationStatus:
              conceptMaterial.generationStatus,
            modelMetadata: conceptMaterial.modelMetadata,
          },
        },
      });

    } catch (aiError) {
      const failureMetadata = {
        provider: "YAKE",
        error: aiError.message,
      };

      keywordMaterial.generationStatus = "failed";
      conceptMaterial.generationStatus = "failed";

      keywordMaterial.modelMetadata = failureMetadata;
      conceptMaterial.modelMetadata = failureMetadata;

      await Promise.all([
        keywordMaterial.save(),
        conceptMaterial.save(),
      ]);

      throw aiError;
    }

  } catch (error) {
    console.error(
      "Document keyword extraction error:",
      error.message
    );

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Unable to generate document keywords and concepts.",
    });
  }
};

// --------------------------------------------------
// GENERATE DOCUMENT PRACTICE QUESTIONS
// --------------------------------------------------

const generateDocumentPracticeQuestions = async (req, res) => {
  let material = null;

  try {
    const { documentId } = req.params;

    // Verify document ownership.
    const ownership = await getOwnedDocument(
      documentId,
      req.user._id
    );

    if (ownership.error) {
      return res.status(ownership.error.status).json({
        success: false,
        message: ownership.error.message,
      });
    }

    // Retrieve extracted document text.
    const textResult = await getProcessedDocumentText(
      ownership.document
    );

    if (textResult.error) {
      return res.status(textResult.error.status).json({
        success: false,
        message: textResult.error.message,
      });
    }

    const extractedText = textResult.extractedText;

    // Create pending material record.
    material = await GeneratedMaterial.create({
      documentId: ownership.document._id,
      userId: req.user._id,
      materialType: "practice_questions",
      generationStatus: "pending",
      content: null,
      modelMetadata: {
        provider: "YAKE",
        method: "Extractive fill-in-the-blank",
      },
    });

    try {
      const result = await generatePracticeQuestions({
        text: extractedText,
      });

      material.content = {
        questions: result.questions,
      };

      material.generationStatus = "completed";

      material.modelMetadata = {
        provider: result.provider,
        method: result.method,
        inputCharacters: result.inputCharacters,
        questionCount: result.questionCount,
      };

      await material.save();

      return res.status(201).json({
        success: true,
        message:
          "Document practice questions generated successfully.",
        data: {
          material: {
            id: material._id,
            documentId: material.documentId,
            materialType: material.materialType,
            content: material.content,
            generationStatus: material.generationStatus,
            modelMetadata: material.modelMetadata,
            createdAt: material.createdAt,
          },
        },
      });

    } catch (aiError) {
      material.generationStatus = "failed";

      material.modelMetadata = {
        provider: "YAKE",
        method: "Extractive fill-in-the-blank",
        error: aiError.message,
      };

      await material.save();

      throw aiError;
    }

  } catch (error) {
    console.error(
      "Practice question generation error:",
      error.message
    );

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Unable to generate document practice questions.",
    });
  }
};


// --------------------------------------------------
// DOCUMENT-GROUNDED QUESTION ANSWERING
// --------------------------------------------------

const answerDocumentQuestionController = async (req, res) => {
  let material = null;

  try {
    const { documentId } = req.params;
    const question = req.body?.question?.trim();

    if (
      typeof question !== "string" ||
      question.length < 5 ||
      question.length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Question must contain between 5 and 1000 characters.",
      });
    }

    // Verify document ownership.
    const ownership = await getOwnedDocument(
      documentId,
      req.user._id
    );

    if (ownership.error) {
      return res.status(ownership.error.status).json({
        success: false,
        message: ownership.error.message,
      });
    }

    // Retrieve processed document content.
    const textResult = await getProcessedDocumentText(
      ownership.document
    );

    if (textResult.error) {
      return res.status(textResult.error.status).json({
        success: false,
        message: textResult.error.message,
      });
    }

    const extractedText = textResult.extractedText;

    // Create pending Q&A material.
    material = await GeneratedMaterial.create({
      documentId: ownership.document._id,
      userId: req.user._id,
      materialType: "qa_answer",
      generationStatus: "pending",
      content: {
        question,
        answer: null,
        answerable: false,
      },
      sourceReferences: [],
      modelMetadata: {
        provider: "BM25",
        method: "Extractive retrieval",
      },
    });

    try {
      const result = await answerDocumentQuestion({
        text: extractedText,
        question,
        topK: 3,
      });

      material.content = {
        question: result.question,
        answer: result.answer,
        answerable: result.answerable,
      };

      material.sourceReferences = result.sourceReferences;

      material.generationStatus = "completed";

      material.modelMetadata = {
        provider: result.provider,
        method: result.method,
        inputCharacters: result.inputCharacters,
        sourceCount: result.sourceCount,
      };

      await material.save();

      return res.status(201).json({
        success: true,
        message: result.answerable
          ? "Document-grounded answer generated successfully."
          : "No relevant answer was found in the document.",
        data: {
          material: {
            id: material._id,
            documentId: material.documentId,
            materialType: material.materialType,
            content: material.content,
            sourceReferences: material.sourceReferences,
            generationStatus: material.generationStatus,
            modelMetadata: material.modelMetadata,
            createdAt: material.createdAt,
          },
        },
      });

    } catch (aiError) {
      material.generationStatus = "failed";

      material.modelMetadata = {
        provider: "BM25",
        method: "Extractive retrieval",
        error: aiError.message,
      };

      await material.save();

      throw aiError;
    }

  } catch (error) {
    console.error(
      "Document question answering error:",
      error.message
    );

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Unable to answer the document question.",
    });
  }
};

// --------------------------------------------------
// RETRIEVE GENERATED LEARNING MATERIALS
// --------------------------------------------------

const getDocumentMaterials = async (req, res) => {
  try {
    const ownership = await getOwnedDocument(
      req.params.documentId,
      req.user._id
    );

    if (ownership.error) {
      return res.status(ownership.error.status).json({
        success: false,
        message: ownership.error.message,
      });
    }

    const materials = await GeneratedMaterial.find({
      documentId: ownership.document._id,
      userId: req.user._id,
      generationStatus: "completed",
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message:
        "Generated learning materials retrieved successfully.",
      data: {
        items: materials,
        totalItems: materials.length,
      },
    });

  } catch (error) {
    console.error(
      "Get document materials error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to retrieve generated learning materials.",
    });
  }
};


module.exports = {
  generateDocumentSummary,
  generateDocumentKeywords,
  generateDocumentPracticeQuestions,
  answerDocumentQuestionController,
  getDocumentMaterials,
};
