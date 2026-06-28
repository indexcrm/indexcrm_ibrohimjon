"use client";

import { XCircle } from "lucide-react";

import { formatMoney } from "@/lib/format";

type CartSummaryProps = {
  subtotal: number;
  total: number;
  itemCount: number;
  onClear: () => void;
};

export function CartSummary({
  subtotal,
  total,
  itemCount,
  onClear,
}: CartSummaryProps) {
  return (
    <section className="no-print border-t border-white/5 bg-[rgba(11,14,20,0.5)] p-4 backdrop-blur-md">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl border border-white/8 bg-white/4 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Soni
          </div>
          <div className="text-3xl font-black text-slate-100">{itemCount}</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/4 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Oraliq
          </div>
          <div className="text-2xl font-black text-slate-100">
            {formatMoney(subtotal)}
          </div>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">
            Jami
          </div>
          <div className="text-2xl font-black text-emerald-400">
            {formatMoney(total)}
          </div>
        </div>
      </div>

      {/* Action button */}
      <button
        type="button"
        onClick={onClear}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-400 transition-all hover:bg-rose-500/20 active:scale-[0.98]"
      >
        <XCircle className="h-5 w-5" />
        Tozalash
      </button>
    </section>
  );
}
