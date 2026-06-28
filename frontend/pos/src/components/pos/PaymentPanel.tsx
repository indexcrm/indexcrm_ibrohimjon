"use client";

import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  CreditCard,
  SplitSquareHorizontal,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { formatMoney } from "@/lib/format";
import { SalePaymentMethod } from "@/services/api/types";

import { IconButton } from "./IconButton";

type Payment = {
  payment_method: SalePaymentMethod;
  amount: number;
  note?: string;
};

type PaymentPanelProps = {
  total: number;
  disabled?: boolean;
  disabledReason?: string;
  loading?: boolean;
  variant?: "online" | "offline";
  onComplete: (payments: Payment[]) => void;
};

type PaymentMode = "cash" | "card" | "mixed";

export function PaymentPanel({
  total,
  disabled,
  disabledReason,
  loading,
  variant = "online",
  onComplete,
}: PaymentPanelProps) {
  const [mode, setMode] = useState<PaymentMode>("cash");
  const [cashInput, setCashInput] = useState(String(total));
  const [cardInput, setCardInput] = useState("0");
  const [tried, setTried] = useState(false);
  const cashInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mode === "cash") {
      setCashInput(String(total));
      setCardInput("0");
    } else if (mode === "card") {
      setCashInput("0");
      setCardInput(String(total));
    } else if (mode === "mixed") {
      setCashInput(String(total));
      setCardInput("0");
      setTimeout(() => {
        cashInputRef.current?.focus();
        cashInputRef.current?.select();
      }, 50);
    }
  }, [mode, total]);

  const cashAmount = Number(cashInput) || 0;
  const cardAmount = Number(cardInput) || 0;

  const paidAmount = useMemo(
    () => Math.round((cashAmount + cardAmount) * 100) / 100,
    [cashAmount, cardAmount],
  );
  const changeAmount = Math.max(0, paidAmount - total);
  const paymentShortfall = Math.max(0, Math.round((total - paidAmount) * 100) / 100);
  const canComplete = total > 0 && paidAmount >= total && !disabled && !loading;
  const isOfflineSale = variant === "offline";
  const readyLabel = isOfflineSale
    ? "Offline savdoni saqlashga tayyor"
    : "Savdoni yakunlashga tayyor";
  const actionLabel = isOfflineSale ? "Offline saqlash" : "Savdoni yakunlash";
  const loadingLabel = isOfflineSale ? "Offline saqlanmoqda" : "Yakunlanmoqda";

  const submitPayment = useCallback(() => {
    setTried(true);
    if (!canComplete) {
      return;
    }
    const payments: Payment[] = [];
    if (cashAmount > 0) {
      payments.push({ payment_method: "CASH", amount: cashAmount });
    }
    if (cardAmount > 0) {
      payments.push({ payment_method: "CARD", amount: cardAmount });
    }
    onComplete(payments);
  }, [canComplete, cardAmount, cashAmount, onComplete]);

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === "F4") {
        event.preventDefault();
        submitPayment();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [submitPayment]);

  return (
    <section className="no-print border-b border-white/5 bg-[rgba(11,14,20,0.4)] p-3 backdrop-blur-md">
      <div className="grid grid-cols-3 gap-2">
        <IconButton
          icon={<Banknote aria-hidden="true" className="h-5 w-5" />}
          label="Naqd"
          tone={mode === "cash" ? "success" : "neutral"}
          onClick={() => setMode("cash")}
        />
        <IconButton
          icon={<CreditCard aria-hidden="true" className="h-5 w-5" />}
          label="Karta"
          tone={mode === "card" ? "primary" : "neutral"}
          onClick={() => setMode("card")}
        />
        <IconButton
          icon={<SplitSquareHorizontal aria-hidden="true" className="h-5 w-5" />}
          label="Aralash"
          tone={mode === "mixed" ? "warning" : "neutral"}
          onClick={() => setMode("mixed")}
        />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <label className="block">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Naqd
          </span>
          <input
            ref={cashInputRef}
            value={cashInput}
            onChange={(event) => {
              const text = event.target.value;
              setCashInput(text);
              const val = Number(text) || 0;
              if (mode === "mixed") {
                const remainder = Math.round((total - val) * 100) / 100;
                setCardInput(String(Math.max(0, remainder)));
              }
            }}
            onFocus={(event) => event.target.select()}
            disabled={mode === "card"}
            inputMode="decimal"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xl font-black text-slate-100 focus:outline-none focus:border-purple-500/50 disabled:opacity-40 transition-colors"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Karta
          </span>
          <input
            value={cardInput}
            onChange={(event) => {
              const text = event.target.value;
              setCardInput(text);
              const val = Number(text) || 0;
              if (mode === "mixed") {
                const remainder = Math.round((total - val) * 100) / 100;
                setCashInput(String(Math.max(0, remainder)));
              }
            }}
            onFocus={(event) => event.target.select()}
            disabled={mode === "cash"}
            inputMode="decimal"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xl font-black text-slate-100 focus:outline-none focus:border-purple-500/50 disabled:opacity-40 transition-colors"
          />
        </label>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-white/8 bg-white/4 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            To&apos;landi
          </div>
          <div className="text-2xl font-black text-slate-100">{formatMoney(paidAmount)}</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/4 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Qaytim
          </div>
          <div className="text-2xl font-black text-slate-100">{formatMoney(changeAmount)}</div>
        </div>
      </div>
      {(canComplete || tried || paymentShortfall > 0) ? (
        <div
          className={`mt-3 flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold ${
            canComplete
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-amber-500/20 bg-amber-500/10 text-amber-300"
          }`}
        >
          {canComplete ? (
            <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          )}
          <span className="text-xs">
            {canComplete
              ? readyLabel
              : total === 0
                ? "Savat bo'sh"
                : paymentShortfall > 0
                  ? `To'lov yetishmayapti: ${formatMoney(paymentShortfall)}`
                  : "To'lov yetarli emas"}
          </span>
        </div>
      ) : null}
      {isOfflineSale ? (
        <div className="mt-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-400/90">
          Savdo ushbu qurilmada saqlanadi. Yakuniy server chek raqami internet
          qaytganda qo&apos;lda sinxronlashdan keyin chiqadi.
        </div>
      ) : null}
      <IconButton
        icon={<CheckCircle2 aria-hidden="true" className="h-6 w-6" />}
        label={loading ? loadingLabel : actionLabel}
        tone="success"
        onClick={submitPayment}
        disabled={!canComplete}
        className="mt-3 h-16 w-full text-lg"
      />
    </section>
  );
}
