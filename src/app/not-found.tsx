import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-grid-pattern flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="glass-card max-w-lg rounded-2xl p-8 sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-sm font-semibold tracking-widest text-blue-400">
          HTTP 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          The route you requested does not exist or may have been moved. Return
          to Nataraj Lakkundi&apos;s portfolio home page.
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
