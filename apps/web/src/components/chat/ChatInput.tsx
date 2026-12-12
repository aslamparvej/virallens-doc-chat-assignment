"use client";

import { useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

interface Props {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState("");

  const submit = () => {
    const message = value.trim();

    if (!message || disabled) return;

    onSend(message);
    setValue("");
  };

  return (
    <div className="border-t border-slate-200 bg-white p-4">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100">
          <button
            type="button"
            disabled
            title="Document attachments coming later"
            className="rounded-lg p-2 text-slate-300"
          >
            <Paperclip size={19} />
          </button>

          <textarea
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                submit();
              }
            }}
            placeholder="Ask anything about this document..."
            rows={1}
            maxLength={4000}
            disabled={disabled}
            className="max-h-36 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-50"
          />

          <button
            onClick={submit}
            disabled={disabled || !value.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Send message"
          >
            <ArrowUp size={19} />
          </button>
        </div>

        <p className="mt-2 text-center text-xs text-slate-400">
          AI can make mistakes. Verify important information against the source
          document.
        </p>
      </div>
    </div>
  );
}