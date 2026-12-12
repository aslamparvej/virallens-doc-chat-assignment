export interface Citation {
  sourceId: string;
  chunkId: string;
  documentTitle: string;
  pageStart: number;
  pageEnd: number;
  excerpt: string;
}

export interface ChatMessage {
  _id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  citations: Citation[];
  createdAt: string;
  isStreaming?: boolean;
}

export interface Conversation {
  _id: string;
  documentId: string;
  documentVersion: number;
  title: string;
  lastMessageAt: string;
  createdAt: string;
}

export interface SourceSelection {
  citation: Citation;
  messageId: string;
}