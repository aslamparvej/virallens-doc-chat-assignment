import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const VOYAGE_API_URL = "https://api.voyageai.com/v1/embeddings";

export const EMBEDDING_MODEL = "voyage-4";
export const EMBEDDING_DIMENSIONS = 1024;
const BATCH_SIZE = 64;

interface VoyageEmbeddingResponse {
  data: Array<{
    embedding: number[];
    index: number;
  }>;
  usage: {
    total_tokens: number;
  };
}

async function embedBatch(
  texts: string[],
  inputType: "document" | "query",
): Promise<number[][]> {
  const response = await fetch(VOYAGE_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.VOYAGE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      input: texts,
      model: EMBEDDING_MODEL,
      input_type: inputType,
      output_dimension: EMBEDDING_DIMENSIONS,
      truncation: false,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new ApiError(
      response.status,
      `Voyage embedding failed: ${errorBody}`,
    );
  }

  const result = (await response.json()) as VoyageEmbeddingResponse;

  if (!result.data || result.data.length !== texts.length) {
    throw new ApiError(502, "Invalid embedding response");
  }

  const sorted = [...result.data].sort((a, b) => a.index - b.index);

  return sorted.map((item) => {
    if (item.embedding.length !== EMBEDDING_DIMENSIONS) {
      throw new ApiError(502, "Unexpected embedding dimensions");
    }

    return item.embedding;
  });
}

export async function generateEmbeddings(
  texts: string[],
  inputType: "document" | "query",
): Promise<number[][]> {
  if (!texts.length) return [];

  const embeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);

    const batchEmbeddings = await embedBatch(batch, inputType);

    embeddings.push(...batchEmbeddings);
  }

  return embeddings;
}

export async function generateQueryEmbedding(
  question: string,
): Promise<number[]> {
  const [embedding] = await generateEmbeddings([question], "query");

  return embedding;
}
