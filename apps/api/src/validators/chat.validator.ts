
import { z } from "zod";

export const askDocumentSchema = z.object({
  documentId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid document ID"),
  question: z.string().trim().min(1).max(4000),
});

export type AskDocumentInput = z.infer<typeof askDocumentSchema>;
