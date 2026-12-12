
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Files,
  MessageSquare,
  CheckCircle2,
  HardDrive,
  Upload,
  ArrowRight,
  FileText,
  Clock3,
  AlertCircle,
  Sparkles,
  Plus,
  Search,
} from "lucide-react";

interface DocumentVersion {
  size: number;
}

interface DashboardDocument {
  _id: string;
  title: string;
  status: "pending" | "processing" | "completed" | "failed";
  currentVersion: number;
  versions?: DocumentVersion[];
  updatedAt?: string;
  createdAt?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function formatBytes(bytes: number) {
  if (!bytes) return "0 MB";

  const mb = bytes / (1024 * 1024);

  if (mb < 1) return `${(bytes / 1024).toFixed(0)} KB`;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;

  return `${(mb / 1024).toFixed(2)} GB`;
}

function formatDate(date?: string) {
  if (!date) return "Recently";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: DashboardDocument["status"] }) {
  const styles = {
    completed: "bg-emerald-50 text-emerald-700",
    processing: "bg-blue-50 text-blue-700",
    pending: "bg-amber-50 text-amber-700",
    failed: "bg-red-50 text-red-700",
  };

  const labels = {
    completed: "Completed",
    processing: "Processing",
    pending: "Pending",
    failed: "Failed",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status === "completed" && <CheckCircle2 size={13} />}
      {status === "processing" && <Clock3 size={13} />}
      {status === "pending" && <Clock3 size={13} />}
      {status === "failed" && <AlertCircle size={13} />}
      {labels[status]}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${iconClass}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default function DashboardOverview() {
  const [documents, setDocuments] = useState<DashboardDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/documents`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load documents");
      }

      const data = result.data;
      const documentList = Array.isArray(data)
        ? data
        : data?.documents ?? [];

      setDocuments(documentList);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  const totalDocuments = documents.length;

  const completedDocuments = documents.filter(
    (doc) => doc.status === "completed",
  ).length;

  const processingDocuments = documents.filter(
    (doc) => doc.status === "processing" || doc.status === "pending",
  ).length;

  const storageUsed = documents.reduce((total, doc) => {
    const current = doc.versions?.find(
      (version) => version.size,
    );

    return total + (current?.size ?? 0);
  }, 0);

  const recentDocuments = [...documents]
    .sort(
      (a, b) =>
        new Date(b.updatedAt ?? b.createdAt ?? 0).getTime() -
        new Date(a.updatedAt ?? a.createdAt ?? 0).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary-600">
            <Sparkles size={16} />
            Your AI document workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your documents and get answers with AI-powered citations.
          </p>
        </div>

        <Link
          href="/documents"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
        >
          <Upload size={18} />
          Upload document
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total documents"
          value={isLoading ? "—" : totalDocuments}
          description="Documents in your workspace"
          icon={Files}
          iconClass="bg-primary-50 text-primary-600"
        />

        <StatCard
          title="Ready to chat"
          value={isLoading ? "—" : completedDocuments}
          description="Successfully processed documents"
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Processing"
          value={isLoading ? "—" : processingDocuments}
          description="Pending or processing documents"
          icon={Clock3}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Storage used"
          value={isLoading ? "—" : formatBytes(storageUsed)}
          description="Based on current document versions"
          icon={HardDrive}
          iconClass="bg-amber-50 text-amber-600"
        />
      </section>

      {/* Main content */}
      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* Recent documents */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Recent documents
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Your recently uploaded files
              </p>
            </div>

            <Link
              href="/documents"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>

          {error ? (
            <div className="flex flex-col items-center px-5 py-12 text-center">
              <AlertCircle size={28} className="text-red-500" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Unable to load documents
              </p>
              <p className="mt-1 text-xs text-slate-500">{error}</p>
              <button
                onClick={loadDocuments}
                className="mt-4 text-sm font-semibold text-primary-600"
              >
                Try again
              </button>
            </div>
          ) : isLoading ? (
            <div className="space-y-4 p-5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : recentDocuments.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-14 text-center">
              <div className="rounded-2xl bg-primary-50 p-4 text-primary-600">
                <FileText size={28} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                No documents yet
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Upload your first PDF to start asking questions with AI.
              </p>
              <Link
                href="/documents"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
              >
                <Plus size={17} /> Upload your first document
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentDocuments.map((doc) => {
                const size =
                  doc.versions?.find((version) => version.size)?.size ?? 0;

                return (
                  <div
                    key={doc._id}
                    className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
                        <FileText size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {doc.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatBytes(size)} · {formatDate(doc.updatedAt ?? doc.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <StatusBadge status={doc.status} />

                      {doc.status === "completed" && (
                        <Link
                          href={`/documents/${doc._id}/chat`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-700"
                        >
                          <MessageSquare size={14} />
                          Chat
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">
              Quick actions
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Get started with ViralLens
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href="/documents"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-primary-300 hover:bg-primary-50"
              >
                <div className="rounded-lg bg-primary-100 p-2 text-primary-700">
                  <Upload size={19} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Upload a document
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Add a new PDF
                  </p>
                </div>
                <ArrowRight size={16} className="text-slate-400" />
              </Link>

              <Link
                href="/documents"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-primary-300 hover:bg-primary-50"
              >
                <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                  <MessageSquare size={19} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Start a conversation
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Choose a document to chat with
                  </p>
                </div>
                <ArrowRight size={16} className="text-slate-400" />
              </Link>

              <Link
                href="/documents"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-primary-300 hover:bg-primary-50"
              >
                <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
                  <Search size={19} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Browse documents
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Find your uploaded files
                  </p>
                </div>
                <ArrowRight size={16} className="text-slate-400" />
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-linear-to-br from-primary-600 to-primary-700 p-5 text-white">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <Sparkles size={21} />
            </div>

            <h3 className="text-lg font-bold">
              Chat with your documents
            </h3>
            <p className="mt-2 text-sm leading-6 text-primary-100">
              Get accurate answers from your PDFs with AI-powered
              retrieval and source citations.
            </p>

            <Link
              href="/documents"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
            >
              Explore documents <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
