"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search, FileText, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

import DocumentUpload from "@/components/documents/DocumentUpload";
import DocumentCard from "@/components/documents/DocumentCard";

import { documentService, UserDocument } from "@/services/document.service";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [replacingId, setReplacingId] = useState<string | null>(null);

  const router = useRouter();

  const replaceInputRef = useRef<HTMLInputElement>(null);

  const loadDocuments = useCallback(async () => {
    try {
      setError("");
      const result = await documentService.getDocuments(search);
      setDocuments(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load documents");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  const handleUpload = async (file: File) => {
    await documentService.uploadDocument(file);
    await loadDocuments();
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this document?",
    );

    if (!confirmed) return;

    try {
      await documentService.deleteDocument(id);
      setDocuments((previous) =>
        previous.filter((document) => document._id !== id),
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const handleReplace = (id: string) => {
    setReplacingId(id);
    replaceInputRef.current?.click();
  };

  const handleReplacementFile = async (file?: File) => {
    if (!file || !replacingId) return;

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Please select a PDF file.");
      return;
    }

    try {
      await documentService.replaceDocument(replacingId, file);
      await loadDocuments();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Replacement failed");
    } finally {
      setReplacingId(null);

      if (replaceInputRef.current) {
        replaceInputRef.current.value = "";
      }
    }
  };

  const completedCount = documents.filter(
    (document) => document.status === "completed",
  ).length;

  const handleOnChat = (documentId: string) => {
     router.push(`/documents/${documentId}/chat`);
  };
  return (
    <main className="min-h-screen bg-[#F8F9FC] px-5 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-primary-600">Workspace</p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              My Documents
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your documents and start conversations with AI.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              {completedCount}
            </span>{" "}
            processed documents
          </div>
        </div>

        <DocumentUpload onUpload={handleUpload} />

        <div className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Your library</h2>

              <p className="mt-1 text-sm text-slate-500">
                {documents.length} documents found
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search documents..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-primary-500"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-600"
            >
              {error}
              <button
                type="button"
                onClick={loadDocuments}
                className="ml-3 font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-primary-600" />
            </div>
          ) : documents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <FileText className="mx-auto text-slate-300" size={42} />

              <h3 className="mt-4 font-semibold text-slate-900">
                No documents found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Upload your first PDF to get started.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {documents.map((document) => (
                <DocumentCard
                  key={document._id}
                  document={document}
                  onDelete={handleDelete}
                  onReplace={handleReplace}
                  onChat={handleOnChat}
                />
              ))}
            </div>
          )}
        </div>

        <input
          ref={replaceInputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => handleReplacementFile(e.target.files?.[0])}
        />
      </div>
    </main>
  );
}
