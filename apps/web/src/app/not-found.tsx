import Link from "next/link";
import { FileQuestion, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-lg text-center">
        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-muted/50">
          <FileQuestion className="h-14 w-14 text-primary-600" strokeWidth={1.3} />
          <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-primary-foreground">
            !
          </span>
        </div>

        {/* Content */}
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
          Error 404
        </p>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>

        <p className="mx-auto mb-8 max-w-md text-base leading-7 text-muted-foreground">
          Looks like this document doesn&apos;t exist or the page you&apos;re looking for
          has been moved. Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/documents"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <Search className="h-4 w-4" />
            Browse Documents
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            Need help?{" "}
            <Link href="/" className="font-medium text-primary-600 hover:underline">
              Return to ViralLens
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
