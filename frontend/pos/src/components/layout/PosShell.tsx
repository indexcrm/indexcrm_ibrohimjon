"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { LogoutButton } from "@/components/auth/LogoutButton";
import { useCashierStore } from "@/stores/cashierStore";

type PosShellProps = {
  children: ReactNode;
};

export function PosShell({ children }: PosShellProps) {
  const {
    activeShiftId,
    branchId,
    cashDeskId,
    cashierEmail,
    cashierName,
    warehouseId,
  } = useCashierStore();

  return (
    <main className="h-screen overflow-hidden bg-cosmic text-slate-100 relative z-10">
      {/* Nebula atmosphere orbs */}
      <div className="nebula-orb-purple" aria-hidden="true" />
      <div className="nebula-orb-blue" aria-hidden="true" />

      <header className="no-print flex h-14 items-center justify-between border-b border-white/5 bg-[rgba(11,14,20,0.6)] px-4 text-white backdrop-blur-md relative z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800 hover:border-slate-600 hover:text-white transition-all active:scale-[0.97] shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Orqaga</span>
          </Link>
          <div className="flex items-baseline gap-3">
            <span className="text-xl font-black tracking-normal bg-gradient-to-r from-purple-300 via-blue-300 to-teal-300 bg-clip-text text-transparent">
              Index POS
            </span>
            <span className="rounded bg-purple-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-300 border border-purple-500/30">
              Kassir
            </span>
          </div>
        </div>
        <div className="flex items-center gap-5 text-sm font-semibold">
          <div className="hidden items-center gap-4 lg:flex">
            {cashierName || cashierEmail ? (
              <span className="text-slate-200">{cashierName || cashierEmail}</span>
            ) : null}
            <span className="text-slate-400">Filial: {branchId ? "Mavjud" : "-"}</span>
            <span className="text-slate-400">Ombor: {warehouseId ? "Mavjud" : "-"}</span>
          </div>
          <LogoutButton variant="dark" />
        </div>
      </header>
      <div className="relative z-10 h-[calc(100vh-3.5rem)]">{children}</div>
    </main>
  );
}
