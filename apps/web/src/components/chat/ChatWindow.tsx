
"use client";

import { useEffect, useRef } from "react";
import { FileText, Sparkles } from "lucide-react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import type { ChatMessage } from "@/types/chat.types";

interface Props {
  documentTitle: string;
  messages: ChatMessage[];
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  onSend: (message: string) => void;
  onCitationClick: (
    citation: ChatMessage["citations"][number],
    messageId: string,
  ) => void;
}

export default function ChatWindow({
  documentTitle,
  messages,
  isLoading,
  isSending,
  error,
  onSend,
  onCitationClick,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  return (
    <section className="flex min-h-0 flex-1 flex-col bg-slate-50">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
          <FileText size={19} />
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-slate-800">
            {documentTitle}
          </h2>
          <p className="text-xs text-slate-500">
            Chat with your document
          </p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          {isLoading ? (
            <div className="py-16 text-center text-sm text-slate-400">
              Loading conversation...
            </div>
          ) : messages.length === 0 ? (
            <div className="mx-auto max-w-lg py-16 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                <Sparkles size={26} />
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Ask your document anything
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Ask questions, find key information, or summarize
                important sections. ViralLens will provide answers
                with source citations.
              </p>

              <div className="mt-7 grid gap-2 text-left sm:grid-cols-2">
                {[
                  "Summarize this document",
                  "What are the key findings?",
                  "List the important dates",
                  "What are the main conclusions?",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => onSend(suggestion)}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-left text-sm text-slate-600 transition hover:border-primary-300 hover:bg-primary-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble
                key={message._id}
                message={message}
                onCitationClick={onCitationClick}
              />
            ))
          )}

          {isSending &&
            !messages.some((message) => message.isStreaming) && (
              <p className="text-xs text-slate-400">
                Preparing your answer...
              </p>
            )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <ChatInput onSend={onSend} disabled={isSending || isLoading} />
    </section>
  );
}
