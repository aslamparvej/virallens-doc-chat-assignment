
import { searchDocumentChunks } from "../vector-search.service.js";
import { generateDocumentAnswer } from "../claude/claude.service.js";
import { ApiError } from "../../utils/ApiError.js";

export async function askDocument(
  userId: string,
  documentId: string,
  question: string,
) {
  // Step 1: Retrieve relevant chunks.
  const retrievedChunks = await searchDocumentChunks(
    userId,
    documentId,
    question,
    5,
  );

  if (!retrievedChunks.length) {
    return {
      answer:
        "I couldn't find relevant information in this document to answer your question.",
      citations: [],
    };
  }

  // Step 2: Give the retrieved chunks stable source IDs.
  const sources = retrievedChunks.map((chunk, index) => ({
    id: `S${index + 1}`,
    text: chunk.text,
    pageStart: chunk.pageStart,
    pageEnd: chunk.pageEnd,
    documentTitle: chunk.documentTitle,
  }));

  // Step 3: Generate a grounded answer.
  const result = await generateDocumentAnswer(
    question,
    sources,
  );

  return {
    question,
    answer: result.answer,
    citations: result.citations,
    retrievedSourceCount: sources.length,
  };
}
