
const AI_SERVICE_URL = (
  process.env.AI_SERVICE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const getAIServiceKey = () => {
  const key = process.env.AI_SERVICE_KEY;

  if (!key) {
    throw new Error("AI_SERVICE_KEY is not configured.");
  }

  return key;
};

const sendAIRequest = async ({
  endpoint,
  body,
  timeout = 180000,
  operation,
}) => {
  const key = getAIServiceKey();

  let response;

  try {
    response = await fetch(`${AI_SERVICE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AI-Service-Key": key,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeout),
    });
  } catch (error) {
    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      const timeoutError = new Error(
        `AI ${operation} service timed out.`
      );

      timeoutError.statusCode = 504;
      throw timeoutError;
    }

    const serviceError = new Error(
      `Unable to connect to the AI ${operation} service.`
    );

    serviceError.statusCode = 503;
    throw serviceError;
  }

  let result;

  try {
    result = await response.json();
  } catch {
    const serviceError = new Error(
      "AI service returned an invalid response."
    );

    serviceError.statusCode = 502;
    throw serviceError;
  }

  if (!response.ok || !result.success) {
    const serviceError = new Error(
      result.detail ||
      result.message ||
      `AI ${operation} failed.`
    );

    serviceError.statusCode =
      response.status >= 500 ? 502 : response.status;

    throw serviceError;
  }

  return result.data;
};


// --------------------------------------------------
// DOCUMENT SUMMARIZATION
// --------------------------------------------------

const generateSummary = async ({
  text,
  summaryLength = "medium",
}) => {
  const result = await sendAIRequest({
    endpoint: "/api/v1/summarize",
    body: {
      text,
      summary_length: summaryLength,
    },
    timeout: 180000,
    operation: "summarization",
  });

  if (
    typeof result?.summary !== "string" ||
    !result.summary.trim()
  ) {
    const serviceError = new Error(
      "AI service returned an empty summary."
    );

    serviceError.statusCode = 502;
    throw serviceError;
  }

  return result;
};


// --------------------------------------------------
// KEYWORD AND CONCEPT EXTRACTION
// --------------------------------------------------

const extractKeywords = async ({ text }) => {
  const result = await sendAIRequest({
    endpoint: "/api/v1/extract-keywords",
    body: { text },
    timeout: 60000,
    operation: "keyword extraction",
  });

  if (
    !Array.isArray(result?.keywords) ||
    !Array.isArray(result?.concepts)
  ) {
    const serviceError = new Error(
      "AI service returned invalid keyword or concept data."
    );

    serviceError.statusCode = 502;
    throw serviceError;
  }

  return result;
};


// --------------------------------------------------
// PRACTICE QUESTION GENERATION
// --------------------------------------------------

const generatePracticeQuestions = async ({ text }) => {
  const result = await sendAIRequest({
    endpoint: "/api/v1/generate-questions",
    body: { text },
    timeout: 60000,
    operation: "practice question generation",
  });

  if (
    !Array.isArray(result?.questions) ||
    result.questions.length === 0
  ) {
    const serviceError = new Error(
      "AI service returned no valid practice questions."
    );

    serviceError.statusCode = 502;
    throw serviceError;
  }

  return result;
};

// --------------------------------------------------
// DOCUMENT-GROUNDED QUESTION ANSWERING
// --------------------------------------------------

const answerDocumentQuestion = async ({
  text,
  question,
  topK = 3,
}) => {
  const result = await sendAIRequest({
    endpoint: "/api/v1/answer-question",
    body: {
      text,
      question,
      top_k: topK,
    },
    timeout: 60000,
    operation: "document question answering",
  });

  if (
    typeof result?.answer !== "string" ||
    typeof result?.answerable !== "boolean" ||
    !Array.isArray(result?.sourceReferences)
  ) {
    const serviceError = new Error(
      "AI service returned invalid question-answer data."
    );

    serviceError.statusCode = 502;
    throw serviceError;
  }

  return result;
};

module.exports = {
  generateSummary,
  extractKeywords,
  generatePracticeQuestions,
  answerDocumentQuestion,
};
