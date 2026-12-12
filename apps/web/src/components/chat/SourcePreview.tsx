"use client";

import { FileText, X } from "lucide-react";
import type { SourceSelection } from "@/types/chat.types";

interface Props {
  source: SourceSelection | null;
  onClose: () => void;
}

export default function SourcePreview({ source, onClose }: Props) {
  if (!source) return null;

  const { citation } = source;

  return (
    <aside className="flex h-full w-full flex-col border-l border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between border-b px-4">
        <div className="flex min-w-0 items-center gap-2">
          <FileText size={18} className="shrink-0 text-primary-600" />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-800">
              Source preview
            </h3>
            <p className="text-xs text-slate-500">
              Page {citation.pageStart}
              {citation.pageEnd !== citation.pageStart
                ? `–${citation.pageEnd}`
                : ""}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          aria-label="Close source preview"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Document
          </p>
          <p className="wrap-break-word text-sm font-medium text-slate-700">
            {citation.documentTitle}
          </p>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-800">
            Retrieved excerpt
          </h4>
          <span className="rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700">
            {citation.sourceId}
          </span>
        </div>

        <blockquote className="rounded-xl border-l-4 border-primary-500 bg-primary-50/50 p-4 text-sm leading-7 text-slate-700">
          {citation.excerpt}
        </blockquote>

        <div className="mt-5 rounded-xl border border-slate-200 p-3">
          <p className="text-xs leading-relaxed text-slate-500">
            This excerpt is the retrieved text used as evidence for the AI
            response. It may not represent the entire PDF page.
          </p>
        </div>
      </div>
    </aside>
  );
}
