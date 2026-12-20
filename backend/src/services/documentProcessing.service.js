
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const extractPdf = async (buffer) => {
  if (buffer.length < 5 || buffer.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error("The uploaded file is not a valid PDF.");
  }

  const result = await pdfParse(buffer);
  const text = result.text.trim();

  if (!text) {
    throw new Error(
      "No readable text was found in this PDF. Scanned documents are not supported yet."
    );
  }

  return {
    text,
    processingMethod: "pdf-parse",
    pageCount: result.numpages || null,
  };
};

const extractDocx = async (buffer) => {
  if (
    buffer.length < 4 ||
    buffer[0] !== 0x50 ||
    buffer[1] !== 0x4b
  ) {
    throw new Error("The uploaded file is not a valid DOCX document.");
  }

  const result = await mammoth.extractRawText({ buffer });
  const text = result.value.trim();

  if (!text) {
    throw new Error("No readable text was found in this DOCX document.");
  }

  return {
    text,
    processingMethod: "mammoth",
    pageCount: null,
  };
};

const extractTxt = async (buffer) => {
  let text;

  try {
    text = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(buffer);
  } catch {
    throw new Error("The TXT file must contain valid UTF-8 text.");
  }

  if (text.includes("\u0000") || !text.trim()) {
    throw new Error("The TXT file is empty or contains unsupported content.");
  }

  return {
    text: text.trim(),
    processingMethod: "utf-8",
    pageCount: null,
  };
};

const extractDocument = async (buffer, fileType) => {
  switch (fileType) {
    case "pdf":
      return extractPdf(buffer);

    case "docx":
      return extractDocx(buffer);

    case "txt":
      return extractTxt(buffer);

    default:
      throw new Error("Unsupported document format.");
  }
};

module.exports = {
  extractDocument,
};
