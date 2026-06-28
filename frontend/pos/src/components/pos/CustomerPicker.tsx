"use client";

import { UserRound, X } from "lucide-react";
import { useState } from "react";

import { useCustomerSearch } from "@/hooks/useCustomers";
import { Customer } from "@/services/api/types";

import { IconButton } from "./IconButton";

type CustomerPickerProps = {
  selectedCustomer: Customer | null;
  onSelectCustomer: (customer: Customer | null) => void;
};

export function CustomerPicker({
  selectedCustomer,
  onSelectCustomer,
}: CustomerPickerProps) {
  const [search, setSearch] = useState("");
  const customersQuery = useCustomerSearch(search);
  const customers = customersQuery.data?.results ?? [];

  return (
    <section className="border-b border-white/5 bg-[rgba(11,14,20,0.3)] p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
          <UserRound aria-hidden="true" className="h-4 w-4" />
          Mijoz
        </div>
        {selectedCustomer ? (
          <IconButton
            icon={<X aria-hidden="true" className="h-4 w-4" />}
            label="Mijozsiz"
            onClick={() => onSelectCustomer(null)}
            className="min-h-9 px-2 py-1 text-xs"
          />
        ) : null}
      </div>
      {selectedCustomer ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <div className="font-black text-emerald-300">
            {selectedCustomer.full_name}
          </div>
          <div className="text-sm font-semibold text-emerald-500/80">
            {selectedCustomer.phone || "Mijozsiz"}
          </div>
        </div>
      ) : (
        <>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Mijoz qidirish"
            className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3 font-semibold text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 transition-colors"
          />
          {customers.length > 0 ? (
            <div className="mt-2 max-h-36 overflow-y-auto rounded-xl border border-white/8 bg-[rgba(11,14,20,0.8)] backdrop-blur-md">
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    onSelectCustomer(customer);
                    setSearch("");
                  }}
                  className="block w-full border-b border-white/5 px-3 py-2 text-left last:border-0 hover:bg-white/5 transition-colors"
                >
                  <span className="block font-black text-slate-100">{customer.full_name}</span>
                  <span className="text-sm text-slate-500">
                    {customer.phone || "-"}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
