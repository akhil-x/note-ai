
const multer = require("multer");
const path = require("path");

const configuredLimit = Number(process.env.MAX_FILE_SIZE_MB || 10);

const MAX_FILE_SIZE =
  Number.isFinite(configuredLimit) && configuredLimit > 0
    ? Math.floor(configuredLimit * 1024 * 1024)
    : 10 * 1024 * 1024;

const allowedTypes = {
  ".pdf": ["application/pdf"],
  ".docx": [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  ".txt": ["text/plain"],
};

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedMimeTypes = allowedTypes[extension];

  if (!allowedMimeTypes) {
    const error = new Error(
      "Unsupported file format. Upload PDF, DOCX or TXT files."
    );
    error.statusCode = 400;
    return callback(error);
  }

  if (!allowedMimeTypes.includes(file.mimetype)) {
    const error = new Error(
      "File type does not match its file extension."
    );
    error.statusCode = 400;
    return callback(error);
  }

  callback(null, true);
};

const uploadDocumentFile = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
});

module.exports = uploadDocumentFile;
