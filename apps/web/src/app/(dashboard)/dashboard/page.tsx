export default function DashboardPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl text-violet-600">
          ✦
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Welcome to ViralLens!
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Your document intelligence workspace is coming soon.
        </p>
      </div>
    </main>
  );
}