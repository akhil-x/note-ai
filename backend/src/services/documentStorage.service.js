
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const STORAGE_ROOT = path.resolve(
  process.cwd(),
  process.env.DOCUMENT_STORAGE_PATH || "private-storage/documents"
);

const resolveStoragePath = (storageReference) => {
  if (
    typeof storageReference !== "string" ||
    !storageReference ||
    path.isAbsolute(storageReference)
  ) {
    throw new Error("Invalid storage reference.");
  }

  const resolvedPath = path.resolve(STORAGE_ROOT, storageReference);
  const relativePath = path.relative(STORAGE_ROOT, resolvedPath);

  if (
    !relativePath ||
    relativePath.startsWith("..") ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error("Invalid storage reference.");
  }

  return resolvedPath;
};

const saveOriginal = async (buffer, extension) => {
  const fileName = `${crypto.randomUUID()}.${extension}`;
  const storageReference = path.join("originals", fileName);
  const fullPath = resolveStoragePath(storageReference);

  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, buffer, { flag: "wx" });

  return storageReference;
};

const saveExtractedText = async (text) => {
  const fileName = `${crypto.randomUUID()}.txt`;
  const storageReference = path.join("extracted", fileName);
  const fullPath = resolveStoragePath(storageReference);

  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, text, {
    encoding: "utf8",
    flag: "wx",
  });

  return storageReference;
};

const readExtractedText = async (storageReference) => {
  const fullPath = resolveStoragePath(storageReference);

  return fs.readFile(fullPath, "utf8");
};

const deleteStoredFile = async (storageReference) => {
  if (!storageReference) {
    return;
  }

  const fullPath = resolveStoragePath(storageReference);

  await fs.rm(fullPath, { force: true });
};

module.exports = {
  saveOriginal,
  saveExtractedText,
  readExtractedText,
  deleteStoredFile,
};
