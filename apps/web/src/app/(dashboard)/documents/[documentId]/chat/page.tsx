"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ChatLayout from "@/components/chat/ChatLayout";

interface DocumentInfo {
  _id: string;
  title: string;
  status: string;
}

export default function DocumentChatPage() {
  const params = useParams<{ documentId: string }>();
  const documentId = params.documentId;

  const [document, setDocument] = useState<DocumentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadDocument() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/documents/${documentId}`,
          { credentials: "include" },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load document");
        }

        if (active) {
          const data = result.data.document ?? result.data;

          setDocument(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load document",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (documentId) void loadDocument();

    return () => {
      active = false;
    };
  }, [documentId]);

  if (loading) {
    return (
      <div className="p-10 text-center text-sm text-slate-500">
        Loading document...
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="p-10 text-center text-sm text-red-600">
        {error || "Document not found"}
      </div>
    );
  }

  if (document.status !== "completed") {
    return (
      <div className="p-10 text-center text-sm text-slate-600">
        This document is not ready for chat yet.
      </div>
    );
  }

  return <ChatLayout documentId={documentId} documentTitle={document.title} />;
}
