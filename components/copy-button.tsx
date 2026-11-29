"use client";

import { useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyButton({ text, className, iconOnly }: { text: string; className?: string; iconOnly?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={className}
      aria-live="polite"
      title={iconOnly ? "Copiar endereço" : undefined}
    >
      {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      <span className={iconOnly ? "sr-only" : undefined}>{copied ? "Endereço copiado" : "Copiar endereço"}</span>
    </button>
  );
}
