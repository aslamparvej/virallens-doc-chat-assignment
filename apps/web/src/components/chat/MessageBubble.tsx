"use client";

import Citation from "./Citation";
import type { ChatMessage } from "@/types/chat.types";
import { Bot, User } from "lucide-react";

interface Props {
  message: ChatMessage;
  onCitationClick: (
    citation: ChatMessage["citations"][number],
    messageId: string,
  ) => void;
}

export default function MessageBubble({ message, onCitationClick }: Props) {
  const isUser = message.role === "user";

  const citationMap = new Map(
    message.citations.map((citation) => [citation.sourceId, citation]),
  );

  const parts = message.content.split(/(\[S\d+\])/g);

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-slate-200 text-slate-700"
            : "bg-primary-100 text-primary-700"
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={19} />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
          isUser
            ? "rounded-tr-sm bg-primary-600 text-white"
            : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
        }`}
      >
        <div className="whitespace-pre-wrap wrap-break-word">
          {parts.map((part, index) => {
            const match = part.match(/^\[(S\d+)\]$/);

            if (!match) {
              return <span key={index}>{part}</span>;
            }

            const citation = citationMap.get(match[1]);

            if (!citation) return null;

            return (
              <Citation
                key={`${message._id}-${index}`}
                citation={citation}
                onClick={() => onCitationClick(citation, message._id)}
              />
            );
          })}
        </div>

        {message.isStreaming && (
          <span className="ml-1 inline-block h-4 w-1 animate-pulse rounded bg-primary-500 align-middle" />
        )}

        {!isUser && message.citations.length > 0 && (
          <div className="mt-3 border-t border-slate-100 pt-2">
            <p className="text-xs font-semibold text-slate-400">
              SOURCES · {message.citations.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}