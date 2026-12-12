import { encode, decode } from "gpt-tokenizer";

export interface TextChunk {
  text: string;
  chunkIndex: number;
  pageStart: number;
  pageEnd: number;
}

interface PageInput {
  pageNumber: number;
  content: string;
}

const CHUNK_SIZE = 800;
const CHUNK_OVERLAP = 120;

export function chunkPages(pages: PageInput[]): TextChunk[] {
  const chunks: TextChunk[] = [];
  let chunkIndex = 0;

  for (const page of pages) {
    const tokens = encode(page.content);

    if (!tokens.length) continue;

    let start = 0;

    while (start < tokens.length) {
      const end = Math.min(start + CHUNK_SIZE, tokens.length);
      const chunkTokens = tokens.slice(start, end);
      const text = decode(chunkTokens).trim();

      if (text) {
        chunks.push({
          text,
          chunkIndex: chunkIndex++,
          pageStart: page.pageNumber,
          pageEnd: page.pageNumber,
        });
      }

      if (end >= tokens.length) break;

      start = end - CHUNK_OVERLAP;
    }
  }

  return chunks;
}