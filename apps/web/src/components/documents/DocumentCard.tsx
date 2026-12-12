"use client";

import {
  FileText,
  MoreHorizontal,
  Trash2,
  RefreshCw,
  MessageSquareText,
} from "lucide-react";

import { UserDocument } from "@/services/document.service";

interface Props {
  document: UserDocument;
  onDelete: (id: string) => void;
  onReplace: (id: string) => void;
  onChat: (id: string) => void;
}

export default function DocumentCard({ document, onDelete, onReplace, onChat }: Props) {
  const statusStyles = {
    completed: "bg-emerald-50 text-emerald-700",
    processing: "bg-blue-50 text-blue-700",
    pending: "bg-amber-50 text-amber-700",
    failed: "bg-red-50 text-red-700",
  };

  const currentVersion = document.versions?.find(
    (version) => version.version === document.currentVersion,
  );

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
          <FileText size={24} />
        </div>

        <button
          type="button"
          aria-label="Document actions"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      <h3 className="mt-5 truncate font-semibold text-slate-900">
        {document.title}
      </h3>

      <p className="mt-2 text-xs text-slate-500">
        {currentVersion?.pageCount ?? 0} pages
        {" · "}v{document.currentVersion}
        {" · "}
        {currentVersion
          ? `${(currentVersion.size / 1024 / 1024).toFixed(2)} MB`
          : "PDF"}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
            statusStyles[document.status]
          }`}
        >
          {document.status}
        </span>

        <span className="text-xs text-slate-400">
          {new Date(document.updatedAt).toLocaleDateString()}
        </span>
      </div>

      <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          disabled={document.status !== "completed"}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={()=> onChat(document._id)}
        >
          <MessageSquareText size={15} />
          Chat
        </button>

        <button
          type="button"
          onClick={() => onReplace(document._id)}
          aria-label="Replace document"
          className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
        >
          <RefreshCw size={15} />
        </button>

        <button
          type="button"
          onClick={() => onDelete(document._id)}
          aria-label="Delete document"
          className="rounded-lg border border-slate-200 p-2.5 text-red-500 hover:bg-red-50"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
