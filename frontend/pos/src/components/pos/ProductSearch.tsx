"use client";

import { AlertCircle, Loader2, PackageSearch, RotateCw, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useProductSearch } from "@/hooks/useProducts";
import { formatMoney } from "@/lib/format";
import { findProductByBarcode } from "@/services/api/products";
import { Product } from "@/services/api/types";

type ProductSearchProps = {
  onSelectProduct: (product: Product) => void;
};

export function ProductSearch({ onSelectProduct }: ProductSearchProps) {
  const [search, setSearch] = useState("");
  const [enterNotice, setEnterNotice] = useState("");
  const [enterLoading, setEnterLoading] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const productsQuery = useProductSearch(search);
  const products = productsQuery.data?.results ?? [];
  const normalizedSearch = search.trim();
  const isSearchReady =
    normalizedSearch.length === 0 || normalizedSearch.length >= 2;

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === "F2" || event.key === "F3") {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  async function handleEnterAdd() {
    const code = search.trim();
    if (!code || enterLoading) {
      return;
    }

    setEnterNotice("");
    setEnterLoading(true);
    try {
      const exactProduct = await findProductByBarcode(code);
      if (exactProduct) {
        onSelectProduct(exactProduct);
        setSearch("");
        searchInputRef.current?.focus();
        return;
      }

      const refreshedProducts = (await productsQuery.refetch()).data?.results ?? [];
      if (refreshedProducts.length === 1) {
        onSelectProduct(refreshedProducts[0]);
        setSearch("");
        searchInputRef.current?.focus();
        return;
      }

      setEnterNotice(`Mahsulot topilmadi: ${code}`);
      searchInputRef.current?.focus();
    } catch (error) {
      setEnterNotice(
        error instanceof TypeError
          ? "Backend bilan aloqa yo'q. Mahsulot qo'shilmadi."
          : `${code} bo'yicha mahsulot qidiruvi amalga oshmadi. Qayta urinib ko'ring.`,
      );
      searchInputRef.current?.focus();
    } finally {
      setEnterLoading(false);
    }
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col bg-[rgba(11,14,20,0.6)]">
      <div className="border-b border-white/8 p-3 bg-[rgba(11,14,20,0.4)] backdrop-blur-md">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-400"
          />
          <input
            id="product-search-input"
            ref={searchInputRef}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setEnterNotice("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                void handleEnterAdd();
              }
            }}
            placeholder="Nomi, barcode yoki QR kod..."
            className="h-14 w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 text-lg font-semibold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/60"
          />
        </div>
        {enterNotice ? (
          <div role="status" className="mt-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-300">
            {enterNotice}
          </div>
        ) : null}
        {enterLoading ? (
          <div role="status" className="mt-2 flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-300">
            <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" />
            Qidirilmoqda...
          </div>
        ) : null}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2 scroll-smooth">
        {!isSearchReady ? (
          <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-white/8 bg-white/3 p-4 text-center">
            <Search aria-hidden="true" className="mb-2 h-6 w-6 text-slate-600" />
            <div className="text-xs font-black text-slate-400">Kamida 2 ta belgi kiriting</div>
          </div>
        ) : null}

        {isSearchReady && productsQuery.isLoading ? (
          <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-white/8 bg-white/3 p-4 text-center">
            <Loader2 aria-hidden="true" className="mb-2 h-6 w-6 animate-spin text-blue-400" />
            <div className="text-xs font-black text-slate-400">Yuklanmoqda...</div>
          </div>
        ) : null}

        {isSearchReady && productsQuery.isError ? (
          <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-center">
            <AlertCircle aria-hidden="true" className="mb-2 h-6 w-6 text-rose-400" />
            <div className="text-xs font-black text-rose-300">Yuklab bo'lmadi</div>
            <button
              type="button"
              onClick={() => void productsQuery.refetch()}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-black text-rose-300 hover:bg-rose-500/20"
            >
              <RotateCw aria-hidden="true" className="h-3 w-3" />
              Qayta
            </button>
          </div>
        ) : null}

        {isSearchReady && productsQuery.isSuccess && products.length > 0 ? (
          <div className="grid grid-cols-1 gap-1.5">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/3 p-3 text-left transition-all duration-150 hover:border-purple-500/50 hover:bg-purple-500/8 active:scale-[0.99] focus:outline-none"
              >
                {/* Name + SKU */}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold text-slate-100 group-hover:text-white">
                    {product.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 font-mono">
                    {product.sku || product.barcode || "—"}
                  </div>
                </div>

                {/* Price */}
                <div className="shrink-0 text-right">
                  <div className="text-sm font-black text-emerald-400 group-hover:text-emerald-300">
                    {formatMoney(product.selling_price)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {isSearchReady && productsQuery.isSuccess && products.length === 0 ? (
          <div className="flex min-h-32 flex-col items-center justify-center rounded-xl border border-white/8 bg-white/3 p-4 text-center">
            <PackageSearch aria-hidden="true" className="mb-2 h-6 w-6 text-slate-600" />
            <div className="text-xs font-black text-slate-400">
              {normalizedSearch ? "Topilmadi" : "Mahsulot yo'q"}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
