"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Info } from "lucide-react";

interface SocialActionLinkProps {
  href: string;
  label: string;
  placeholderLabel: string;
  configHint: string;
  icon: ReactNode;
  className?: string;
}

export function SocialActionLink({
  href,
  label,
  placeholderLabel,
  configHint,
  icon,
  className = "",
}: SocialActionLinkProps) {
  const [showHint, setShowHint] = useState(false);

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={className}
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setShowHint((prev) => !prev)}
        title={configHint}
        aria-label={`${label} (${placeholderLabel})`}
        className={`${className} cursor-pointer`}
      >
        {icon}
        <span>{placeholderLabel}</span>
      </button>
      {showHint ? (
        <div
          role="status"
          className="mt-2 flex items-start gap-2 rounded-lg border border-indigo-500/30 bg-slate-900/95 px-3 py-2 text-xs text-slate-300 shadow-xl"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
          <span>{configHint}</span>
        </div>
      ) : null}
    </div>
  );
}
