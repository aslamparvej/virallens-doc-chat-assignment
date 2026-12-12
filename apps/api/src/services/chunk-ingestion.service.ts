import mongoose from "mongoose";
import Document from "../models/document.model.js";
import DocumentPage from "../models/document-page.model.js";
import DocumentChunk from "../models/document-chunk.model.js";
import { chunkPages } from "../utils/chunk-text.js";
import { generateEmbeddings, EMBEDDING_MODEL } from "./embedding.service.js";
import { ApiError } from "../utils/ApiError.js";

export async function ingestDocumentVersion(
  userId: string,
  documentId: string,
  version: number,
) {
  const document = await Document.findOne({
    _id: documentId,
    userId,
  });

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  const pages = await DocumentPage.find({
    userId: new mongoose.Types.ObjectId(userId),
    documentId: new mongoose.Types.ObjectId(documentId),
    version,
  })
    .sort({ pageNumber: 1 })
    .select("pageNumber content")
    .lean();

  if (!pages.length) {
    throw new ApiError(400, "No extracted pages found");
  }

  const chunks = chunkPages(pages);

  if (!chunks.length) {
    throw new ApiError(400, "No text chunks generated");
  }

  const embeddings = await generateEmbeddings(
    chunks.map((chunk) => chunk.text),
    "document",
  );

  if (embeddings.length !== chunks.length) {
    throw new ApiError(502, "Embedding count mismatch");
  }

  const records = chunks.map((chunk, index) => ({
    userId: new mongoose.Types.ObjectId(userId),
    documentId: new mongoose.Types.ObjectId(documentId),
    version,
    chunkIndex: chunk.chunkIndex,
    text: chunk.text,
    pageStart: chunk.pageStart,
    pageEnd: chunk.pageEnd,
    embedding: embeddings[index],
    embeddingModel: EMBEDDING_MODEL,
  }));

  // Make retries idempotent for this version.
  await DocumentChunk.deleteMany({
    userId,
    documentId,
    version,
  });

  await DocumentChunk.insertMany(records, {
    ordered: true,
  });

  return {
    documentId,
    version,
    chunkCount: records.length,
  };
}