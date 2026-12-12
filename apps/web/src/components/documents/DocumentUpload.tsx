"use client";

import { useRef, useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";

interface Props {
  onUpload: (file: File) => Promise<void>;
}

export default function DocumentUpload({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file?: File) => {
    if (!file) return;

    setError("");

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF file.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setError("Maximum file size is 20 MB.");
      return;
    }

    setLoading(true);

    try {
      await onUpload(file);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed"
      );
    } finally {
      setLoading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files[0]);
        }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${
          dragging
            ? "border-primary-500 bg-primary-50"
            : "border-slate-200 bg-slate-50 hover:border-primary-300"
        }`}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600">
          <UploadCloud size={27} />
        </div>

        <h3 className="font-semibold text-slate-900">
          Upload your documents
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Drag and drop your PDF here or browse files.
        </p>

        <button
          type="button"
          disabled={loading}
          onClick={() => inputRef.current?.click()}
          className="mt-5 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
        >
          {loading ? "Processing PDF..." : "Choose PDF"}
        </button>

        <p className="mt-4 text-xs text-slate-400">
          PDF files only · Maximum 20 MB
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-center justify-between rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {error}
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
