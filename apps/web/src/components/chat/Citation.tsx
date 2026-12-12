"use client";

import type { Citation as CitationType } from "@/types/chat.types";

interface Props {
  citation: CitationType;
  onClick: () => void;
}

export default function Citation({ citation, onClick }: Props) {
  const pageLabel =
    citation.pageStart === citation.pageEnd
      ? `Page ${citation.pageStart}`
      : `Pages ${citation.pageStart}-${citation.pageEnd}`;

  return (
    <button
      onClick={onClick}
      className="mx-1 inline-flex items-center gap-1 rounded-md border border-primary-200 bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
      title={`View ${citation.documentTitle}`}
    >
      <span>{pageLabel}</span>
    </button>
  );
}