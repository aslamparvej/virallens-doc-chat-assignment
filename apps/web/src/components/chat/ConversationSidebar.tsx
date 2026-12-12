"use client";

import { MessageSquare, Plus, Trash2, X } from "lucide-react";
import type { Conversation } from "@/types/chat.types";

interface Props {
  conversations: Conversation[];
  activeId?: string;
  onCreate: () => void;
  onSelect: (conversation: Conversation) => void;
  onDelete: (id: string) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

export default function ConversationSidebar({
  conversations,
  activeId,
  onCreate,
  onSelect,
  onDelete,
  mobileOpen,
  onClose,
}: Props) {
  return (
    <>
      {mobileOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-label="Close conversations"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:z-auto lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b px-4">
          <div>
            <h2 className="font-semibold text-slate-800">Conversations</h2>
            <p className="text-xs text-slate-500">Your document discussions</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={onCreate}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <Plus size={18} />
            New conversation
          </button>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Recent conversations
          </p>

          {conversations.map((conversation) => (
            <div
              key={conversation._id}
              className={`group flex items-center gap-2 rounded-xl px-3 py-3 ${
                activeId === conversation._id
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <button
                onClick={() => {
                  onSelect(conversation);
                  onClose();
                }}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <MessageSquare size={17} className="shrink-0" />
                <span className="truncate text-sm font-medium">
                  {conversation.title}
                </span>
              </button>

              <button
                onClick={() => onDelete(conversation._id)}
                className="rounded-md p-1.5 text-slate-400 opacity-0 hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 focus:opacity-100"
                aria-label="Delete conversation"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}

          {!conversations.length && (
            <p className="px-2 py-6 text-center text-sm text-slate-400">
              No conversations yet.
            </p>
          )}
        </div>
      </aside>
    </>
  );
}