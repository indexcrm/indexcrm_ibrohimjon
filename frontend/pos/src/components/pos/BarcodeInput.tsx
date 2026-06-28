"use client";

import { Loader2, ScanBarcode } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

import { IconButton } from "./IconButton";

type BarcodeInputProps = {
  disabled?: boolean;
  busy?: boolean;
  onScan: (code: string) => void | Promise<void>;
};

function normalizeScanInput(value: string) {
  return value.replace(/[\r\n\t]/g, "").trim();
}

const DUPLICATE_SCAN_WINDOW_MS = 450;

export function BarcodeInput({ disabled, busy, onScan }: BarcodeInputProps) {
  const [code, setCode] = useState("");
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const processingRef = useRef(false);
  const queueRef = useRef<string[]>([]);
  const lastSubmittedRef = useRef<{ code: string; at: number } | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const listener = (event: KeyboardEvent) => {
      if (event.key === "F2") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  async function processQueue() {
    if (processingRef.current) {
      return;
    }

    processingRef.current = true;
    setProcessing(true);
    try {
      while (queueRef.current.length > 0) {
        const nextCode = queueRef.current.shift();
        if (nextCode) {
          await onScan(nextCode);
        }
      }
    } finally {
      processingRef.current = false;
      setProcessing(false);
      inputRef.current?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = normalizeScanInput(code);
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    const now = Date.now();
    const lastSubmitted = lastSubmittedRef.current;
    if (
      lastSubmitted &&
      lastSubmitted.code === trimmed &&
      now - lastSubmitted.at < DUPLICATE_SCAN_WINDOW_MS
    ) {
      setCode("");
      inputRef.current?.focus();
      return;
    }
    lastSubmittedRef.current = { code: trimmed, at: now };

    queueRef.current.push(trimmed);
    setCode("");
    inputRef.current?.focus();
    await processQueue();
  }

  const isBusy = busy || processing;

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <ScanBarcode
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
        />
        <input
          ref={inputRef}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          disabled={disabled}
          onFocus={(event) => event.target.select()}
          placeholder={isBusy ? "Skan qilinmoqda..." : "Barcode / SKU"}
          autoComplete="off"
          aria-label="Barcode yoki SKU"
          title="Barcode yoki SKU"
          inputMode="search"
          className="h-9 w-full rounded-xl border border-white/10 bg-white/5 pl-9 pr-3 text-sm font-bold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
        />
      </div>
      <IconButton
        type="submit"
        icon={
          isBusy ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <ScanBarcode aria-hidden="true" className="h-4 w-4" />
          )
        }
        label={isBusy ? "Skan" : "Skan"}
        tone="primary"
        disabled={disabled}
        className="min-w-20"
      />
    </form>
  );
}
