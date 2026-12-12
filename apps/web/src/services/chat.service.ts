import type { ChatMessage, Conversation, Citation } from "@/types/chat.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result.data as T;
}

export const chatService = {
  createConversation(documentId: string) {
    console.log("createConversation calling...")
    return apiRequest<Conversation>("/chat/conversations", {
      method: "POST",
      body: JSON.stringify({ documentId }),
    });
  },

  getConversations(documentId: string) {
    return apiRequest<Conversation[]>(
      `/chat/conversations?documentId=${encodeURIComponent(documentId)}`,
    );
  },

  getMessages(conversationId: string) {
    return apiRequest<{
      conversation: Conversation;
      messages: ChatMessage[];
    }>(`/chat/conversations/${conversationId}/messages`);
  },

  deleteConversation(conversationId: string) {
    return apiRequest<{ deleted: boolean }>(
      `/chat/conversations/${conversationId}`,
      { method: "DELETE" },
    );
  },

  async streamMessage(
    conversationId: string,
    content: string,
    callbacks: {
      onToken: (text: string) => void;
      onUserMessage?: (message: { id: string; content: string }) => void;
      onDone: (result: {
        messageId: string;
        content: string;
        citations: Citation[];
      }) => void;
      onError: (message: string) => void;
      signal?: AbortSignal;
    },
  ) {
    console.log("streamMessage....")
    const response = await fetch(
      `${API_URL}/chat/conversations/${conversationId}/messages`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
        signal: callbacks.signal,
      },
    );

    if (!response.ok) {
      const result = await response.json().catch(() => null);
      throw new Error(result?.message || "Unable to send message");
    }

    if (!response.body) {
      throw new Error("Streaming response is unavailable");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    const handleEvent = (rawEvent: string) => {
      const lines = rawEvent.split(/\r?\n/);
      let eventName = "message";
      const dataLines: string[] = [];

      for (const line of lines) {
        if (line.startsWith("event:")) {
          eventName = line.slice(6).trim();
        } else if (line.startsWith("data:")) {
          dataLines.push(line.slice(5).trimStart());
        }
      }

      if (!dataLines.length) return;

      const data = JSON.parse(dataLines.join("\n"));

      switch (eventName) {
        case "user_message":
          callbacks.onUserMessage?.(data);
          break;
        case "token":
          callbacks.onToken(data.text);
          break;
        case "done":
          callbacks.onDone(data);
          break;
        case "error":
          callbacks.onError(data.message);
          break;
      }
    };

    try {
      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let boundary: number;

        while ((boundary = buffer.search(/\r?\n\r?\n/)) !== -1) {
          const rawEvent = buffer.slice(0, boundary);
          const separator =
            buffer.slice(boundary).match(/^\r?\n\r?\n/)?.[0] ?? "\n\n";

          buffer = buffer.slice(boundary + separator.length);
          handleEvent(rawEvent);
        }
      }

      buffer += decoder.decode();

      if (buffer.trim()) {
        handleEvent(buffer);
      }
    } finally {
      reader.releaseLock();
    }
  },
};