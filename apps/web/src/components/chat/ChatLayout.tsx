"use client";

import { useState } from "react";
import { Menu, PanelRight } from "lucide-react";
import ConversationSidebar from "./ConversationSidebar";
import ChatWindow from "./ChatWindow";
import SourcePreview from "./SourcePreview";
import { useDocumentChat } from "@/hooks/useDocumentChat";

interface Props {
  documentId: string;
  documentTitle: string;
}

export default function ChatLayout({ documentId, documentTitle }: Props) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(true);

  const {
    conversations,
    activeConversation,
    messages,
    selectedSource,
    isLoading,
    isSending,
    error,
    openConversation,
    createConversation,
    sendMessage,
    selectCitation,
    deleteConversation,
    setSelectedSource,
  } = useDocumentChat(documentId);

  const handleCreate = async () => {
    await createConversation();
    setMobileSidebarOpen(false);
  };

  const handleCitationClick = (
    citation: (typeof messages)[number]["citations"][number],
    messageId: string,
  ) => {
    selectCitation(citation, messageId);
    setSourceOpen(true);
  };

  return (
    <div className="relative -m-4 flex h-[calc(100dvh-4rem)] min-h-125 overflow-hidden bg-white sm:-m-6 lg:-m-8">
      <ConversationSidebar
        conversations={conversations}
        activeId={activeConversation?._id}
        onCreate={handleCreate}
        onSelect={openConversation}
        onDelete={deleteConversation}
        mobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="flex items-center gap-2 text-sm font-medium text-slate-600"
          >
            <Menu size={18} />
            Conversations
          </button>

          <button
            onClick={() => setSourceOpen((value) => !value)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Toggle source panel"
          >
            <PanelRight size={18} />
          </button>
        </div>

        <ChatWindow
          documentTitle={documentTitle}
          messages={messages}
          isLoading={isLoading}
          isSending={isSending}
          error={error}
          onSend={sendMessage}
          onCitationClick={handleCitationClick}
        />
      </div>

      {sourceOpen && (
        <div className="hidden w-80 shrink-0 xl:block">
          <SourcePreview
            source={selectedSource}
            onClose={() => {
              setSelectedSource(null);
              setSourceOpen(false);
            }}
          />
        </div>
      )}

      {sourceOpen && selectedSource && (
        <div className="absolute inset-0 z-30 bg-white xl:hidden">
          <SourcePreview
            source={selectedSource}
            onClose={() => setSourceOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
