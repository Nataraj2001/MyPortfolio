"use client";

import { useState } from "react";
import { Download, FileWarning, Loader2, X } from "lucide-react";
import { RESUME_LOCAL_FILENAME, portfolioConfig } from "@/config/portfolio";

interface ResumeButtonProps {
  variant?: "primary" | "secondary";
  className?: string;
  label?: string;
}

export function ResumeButton({
  variant = "secondary",
  className = "",
  label = "Download Resume",
}: ResumeButtonProps) {
  const [isChecking, setIsChecking] = useState(false);
  const [missingModalOpen, setMissingModalOpen] = useState(false);

  const handleDownload = async () => {
    if (portfolioConfig.contact.resumeExternalUrl) {
      window.open(
        portfolioConfig.contact.resumeExternalUrl,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    setIsChecking(true);
    try {
      const response = await fetch("/api/resume?check=1", {
        method: "GET",
        cache: "no-store",
      });
      if (!response.ok) {
        setMissingModalOpen(true);
        return;
      }
      const data = (await response.json()) as { available?: boolean };
      if (!data.available) {
        setMissingModalOpen(true);
        return;
      }

      const link = document.createElement("a");
      link.href = "/api/resume";
      link.download = RESUME_LOCAL_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setMissingModalOpen(true);
    } finally {
      setIsChecking(false);
    }
  };

  const baseStyles =
    variant === "primary"
      ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-950/50 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500"
      : "border border-slate-700/80 bg-slate-900/70 text-slate-100 hover:border-blue-400/60 hover:bg-slate-800/80";

  return (
    <>
      <button
        type="button"
        onClick={handleDownload}
        disabled={isChecking}
        className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70 ${baseStyles} ${className}`}
      >
        {isChecking ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{isChecking ? "Checking Resume..." : label}</span>
      </button>

      {missingModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div className="glass-card relative w-full max-w-md rounded-2xl p-6 text-left">
            <button
              type="button"
              onClick={() => setMissingModalOpen(false)}
              aria-label="Close resume notice"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <FileWarning className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="resume-modal-title"
                  className="text-base font-semibold text-slate-100"
                >
                  Resume PDF Not Uploaded Yet
                </h3>
                <p className="text-xs text-slate-400">
                  Configurable resume download
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              No placeholder or generated resume is served. To enable instant PDF
              download, place your resume file at:
            </p>
            <code className="mt-3 block overflow-x-auto rounded-lg border border-slate-800 bg-slate-950/90 px-3 py-2 font-mono text-xs text-blue-300">
              public/resume/{RESUME_LOCAL_FILENAME}
            </code>
            <p className="mt-3 text-xs text-slate-400">
              Or set{" "}
              <code className="font-mono text-slate-300">
                NEXT_PUBLIC_RESUME_URL
              </code>{" "}
              in your environment variables.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setMissingModalOpen(false)}
                className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
