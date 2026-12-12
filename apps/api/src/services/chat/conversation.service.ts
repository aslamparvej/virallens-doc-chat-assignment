import mongoose from "mongoose";
import Conversation from "../../models/conversation.model.js";
import ChatMessage from "../../models/chat-message.model.js";
import Document from "../../models/document.model.js";
import { ApiError } from "../../utils/ApiError.js";

export async function createConversation(userId: string, documentId: string) {
  const document = await Document.findOne({
    _id: documentId,
    userId,
    status: "completed",
  }).select("_id title currentVersion");

  if (!document) {
    throw new ApiError(404, "Document not found or unavailable");
  }

  return Conversation.create({
    userId,
    documentId: document._id,
    documentVersion: document.currentVersion,
    title: "New conversation",
    lastMessageAt: new Date(),
  });
}

export async function getConversations(userId: string, documentId?: string) {
  const filter: Record<string, unknown> = { userId };

  if (documentId) {
    if (!mongoose.isValidObjectId(documentId)) {
      throw new ApiError(400, "Invalid document ID");
    }

    filter.documentId = documentId;
  }

  return Conversation.find(filter)
    .sort({ lastMessageAt: -1 })
    .select("_id documentId documentVersion title lastMessageAt createdAt")
    .lean();
}

export async function getConversationMessages(
  userId: string,
  conversationId: string,
) {
  const conversation = await Conversation.findOne({
    _id: conversationId,
    userId,
  });

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const messages = await ChatMessage.find({
    conversationId: conversation._id,
    userId,
  })
    .sort({ createdAt: 1 })
    .lean();

  return { conversation, messages };
}

export async function deleteConversation(
  userId: string,
  conversationId: string,
) {
  const conversation = await Conversation.findOneAndDelete({
    _id: conversationId,
    userId,
  });

  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  await ChatMessage.deleteMany({
    conversationId: conversation._id,
    userId,
  });

  return { deleted: true };
}