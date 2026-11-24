"use client";

import React, { useState } from "react";

interface CopyButtonProps {
  text: string;
  label?: string;
}

export function CopyButton({ text, label = "Copy" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded border border-neutral-800 bg-neutral-900/90 px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition-colors hover:border-emerald-600 hover:text-emerald-300"
      aria-label={label}
    >
      <span>{copied ? "✓ Copied" : label}</span>
    </button>
  );
}
