import mongoose from "mongoose";
import Document from "../models/document.model.js";
import DocumentChunk from "../models/document-chunk.model.js";
import { generateQueryEmbedding } from "./embedding.service.js";
import { ApiError } from "../utils/ApiError.js";

const VECTOR_INDEX = "vector_index";

interface RetrievedChunk {
  _id: mongoose.Types.ObjectId;
  text: string;
  documentId: mongoose.Types.ObjectId;
  version: number;
  chunkIndex: number;
  pageStart: number;
  pageEnd: number;
  score: number;
}

export async function searchDocumentChunks(
  userId: string,
  documentId: string,
  question: string,
  limit = 5,
) {
  const document = await Document.findOne({
    _id: documentId,
    userId,
    status: "completed",
  }).select("_id currentVersion title");

  if (!document) {
    throw new ApiError(404, "Document not found or unavailable");
  }

  const queryEmbedding = await generateQueryEmbedding(question);

  const results = await DocumentChunk.aggregate<RetrievedChunk>([
    {
      $vectorSearch: {
        index: VECTOR_INDEX,
        path: "embedding",
        queryVector: queryEmbedding,
        numCandidates: 100,
        limit,
        filter: {
          userId: new mongoose.Types.ObjectId(userId),
          documentId: document._id,
          version: document.currentVersion,
        },
      },
    },
    {
      $project: {
        _id: 1,
        text: 1,
        documentId: 1,
        version: 1,
        chunkIndex: 1,
        pageStart: 1,
        pageEnd: 1,
        score: {
          $meta: "vectorSearchScore",
        },
      },
    },
  ]);

  console.log("DocumentChunk Result", results)

  return results.map((chunk) => ({
    ...chunk,
    documentTitle: document.title,
  }));
}
