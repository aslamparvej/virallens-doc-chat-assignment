"use client";

import { useCallback, useEffect, useState } from "react";
import { chatService } from "@/services/chat.service";
import type {
  ChatMessage,
  Conversation,
  Citation,
  SourceSelection,
} from "@/types/chat.types";

export function useDocumentChat(documentId: string) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] =
    useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedSource, setSelectedSource] = useState<SourceSelection | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadConversations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await chatService.getConversations(documentId);
      setConversations(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load conversations",
      );
    } finally {
      setIsLoading(false);
    }
  }, [documentId]);

  const openConversation = useCallback(async (conversation: Conversation) => {
    setActiveConversation(conversation);
    setMessages([]);
    setSelectedSource(null);
    setError(null);
    setIsLoading(true);

    try {
      const result = await chatService.getMessages(conversation._id);
      setMessages(result.messages);
      setActiveConversation(result.conversation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load messages");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createConversation = useCallback(async () => {
    setError(null);

    try {
      const conversation = await chatService.createConversation(documentId);

      setConversations((previous) => [conversation, ...previous]);
      setActiveConversation(conversation);
      setMessages([]);
      setSelectedSource(null);

      return conversation;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create conversation",
      );
      throw err;
    }
  }, [documentId]);

  const sendMessage = useCallback(
    async (content: string) => {
      const question = content.trim();

      if (!question || !activeConversation || isSending) return;

      setError(null);
      setIsSending(true);

      const userTempId = crypto.randomUUID();
      const assistantTempId = crypto.randomUUID();

      setMessages((previous) => [
        ...previous,
        {
          _id: userTempId,
          conversationId: activeConversation._id,
          role: "user",
          content: question,
          citations: [],
          createdAt: new Date().toISOString(),
        },
        {
          _id: assistantTempId,
          conversationId: activeConversation._id,
          role: "assistant",
          content: "",
          citations: [],
          createdAt: new Date().toISOString(),
          isStreaming: true,
        },
      ]);

      try {
        await chatService.streamMessage(activeConversation._id, question, {
          onToken: (text) => {
            setMessages((previous) =>
              previous.map((message) =>
                message._id === assistantTempId
                  ? { ...message, content: message.content + text }
                  : message,
              ),
            );
          },

          onUserMessage: (data) => {
            setMessages((previous) =>
              previous.map((message) =>
                message._id === userTempId
                  ? { ...message, _id: data.id }
                  : message,
              ),
            );
          },

          onDone: (result) => {
            setMessages((previous) =>
              previous.map((message) =>
                message._id === assistantTempId
                  ? {
                      ...message,
                      _id: result.messageId,
                      content: result.content,
                      citations: result.citations,
                      isStreaming: false,
                    }
                  : message,
              ),
            );

            setConversations((previous) =>
              previous.map((conversation) =>
                conversation._id === activeConversation._id
                  ? {
                      ...conversation,
                      lastMessageAt: new Date().toISOString(),
                    }
                  : conversation,
              ),
            );
          },

          onError: (message) => {
            setError(message);
          },
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Message failed";

        setError(message);

        setMessages((previous) =>
          previous.filter(
            (item) => item._id !== assistantTempId && item._id !== userTempId,
          ),
        );
      } finally {
        setIsSending(false);
      }
    },
    [activeConversation, isSending],
  );

  const selectCitation = useCallback(
    (citation: Citation, messageId: string) => {
      setSelectedSource({ citation, messageId });
    },
    [],
  );

  const deleteConversation = useCallback(
    async (conversationId: string) => {
      await chatService.deleteConversation(conversationId);

      setConversations((previous) =>
        previous.filter((item) => item._id !== conversationId),
      );

      if (activeConversation?._id === conversationId) {
        setActiveConversation(null);
        setMessages([]);
        setSelectedSource(null);
      }
    },
    [activeConversation],
  );

  useEffect(() => {
    void loadConversations();
  }, [loadConversations]);

  return {
    conversations,
    activeConversation,
    messages,
    selectedSource,
    isLoading,
    isSending,
    error,
    loadConversations,
    openConversation,
    createConversation,
    sendMessage,
    selectCitation,
    deleteConversation,
    setSelectedSource,
  };
}
