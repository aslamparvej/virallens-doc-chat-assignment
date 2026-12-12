
import { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {
  createConversation,
  getConversations,
  getConversationMessages,
  deleteConversation,
} from "../services/chat/conversation.service.js";
import { streamConversationAnswer } from "../services/chat/chat-stream.service.js";
import { getStringParam } from "../utils/params.js";

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/);

export const createConversationController = asyncHandler(
  async (req: Request, res: Response) => {
    const schema = z.object({
      documentId: objectIdSchema,
    });

    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(400, "Invalid document ID");
    }

    const conversation = await createConversation(
      req.user!.id,
      parsed.data.documentId,
    );

    res.status(201).json({
      success: true,
      data: conversation,
    });
  },
);

export const listConversationsController = asyncHandler(
  async (req: Request, res: Response) => {
    const documentId =
      typeof req.query.documentId === "string"
        ? req.query.documentId
        : undefined;

    const conversations = await getConversations(
      req.user!.id,
      documentId,
    );

    res.json({
      success: true,
      data: conversations,
    });
  },
);

export const getMessagesController = asyncHandler(
  async (req: Request, res: Response) => {
    const conversationId = getStringParam(req.params.conversationId);
    if (!objectIdSchema.safeParse(req.params.conversationId).success) {
      throw new ApiError(400, "Invalid conversation ID");
    }

    const result = await getConversationMessages(
      req.user!.id,
      conversationId
    );

    res.json({
      success: true,
      data: result,
    });
  },
);

export const deleteConversationController = asyncHandler(
  async (req: Request, res: Response) => {
    const conversationId = getStringParam(req.params.conversationId);
    if (!objectIdSchema.safeParse(req.params.conversationId).success) {
      throw new ApiError(400, "Invalid conversation ID");
    }

    await deleteConversation(
      req.user!.id,
      conversationId,
    );

    res.json({
      success: true,
      message: "Conversation deleted",
    });
  },
);

export const sendMessageController = asyncHandler(
  async (req: Request, res: Response) => {
    console.log("sendMessageController...", req.body, req.params.conversationId);
    const parsed = z.object({
      content: z.string().trim().min(1).max(4000),
    }).safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(400, "Message must contain 1–4000 characters");
    }

    const controller = new AbortController();

    res.on("close", () => {
      if (!res.writableEnded) {
        controller.abort();
      }
    });

    res.status(200);
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders();
    const conversationId = getStringParam(req.params.conversationId);
    try {
      await streamConversationAnswer(
        req.user!.id,
        conversationId,
        parsed.data.content,
        res,
        controller.signal,
      );

      if (!res.writableEnded) res.end();
    } catch (error) {
      if (!controller.signal.aborted && !res.writableEnded) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to generate response";

        res.write(
          `event: error\ndata: ${JSON.stringify({ message })}\n\n`,
        );
        res.end();
      }
    }
  },
);
