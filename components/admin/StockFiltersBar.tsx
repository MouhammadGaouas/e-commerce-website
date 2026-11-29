"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";
import type {
  StockInventoryFilter,
  StockInventorySort,
  StockInventorySummary,
} from "@/lib/services/products";

interface StockFiltersBarProps {
  q: string;
  filter: StockInventoryFilter;
  sort: StockInventorySort;
  summary: StockInventorySummary;
}

const FILTER_OPTIONS: {
  value: StockInventoryFilter;
  label: string;
  countKey: keyof StockInventorySummary;
  activeClass: string;
}[] = [
  {
    value: "all",
    label: "All",
    countKey: "total",
    activeClass: "border-orange-500/40 bg-orange-500/15 text-orange-300",
  },
  {
    value: "in_stock",
    label: "In Stock",
    countKey: "inStock",
    activeClass: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  },
  {
    value: "low_stock",
    label: "Low Stock",
    countKey: "lowStock",
    activeClass: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  },
  {
    value: "out_of_stock",
    label: "Out of Stock",
    countKey: "outOfStock",
    activeClass: "border-red-500/40 bg-red-500/15 text-red-300",
  },
];

const SORT_OPTIONS: { value: StockInventorySort; label: string }[] = [
  { value: "stock_asc", label: "Stock: Low to High" },
  { value: "stock_desc", label: "Stock: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
];

export default function StockFiltersBar({
  q,
  filter,
  sort,
  summary,
}: StockFiltersBarProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [searchValue, setSearchValue] = useState(q);

  const navigate = (next: {
    q?: string;
    filter?: StockInventoryFilter;
    sort?: StockInventorySort;
  }) => {
    const params = new URLSearchParams();
    const nextQ = (next.q ?? searchValue).trim();
    const nextFilter = next.filter ?? filter;
    const nextSort = next.sort ?? sort;

    if (nextQ) params.set("q", nextQ);
    if (nextFilter !== "all") params.set("filter", nextFilter);
    if (nextSort !== "stock_asc") params.set("sort", nextSort);

    const query = params.toString();
    startTransition(() => {
      router.push(query ? `/admin/stock?${query}` : "/admin/stock");
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ q: searchValue });
  };

  const handleClearSearch = () => {
    setSearchValue("");
    navigate({ q: "" });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-4 sm:p-5 shadow-lg shadow-black/30">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search products by name, description, or ID..."
            aria-label="Search products"
            className="w-full rounded-xl border border-white/[0.08] bg-[#0a0a0c] pl-9 pr-20 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
            {searchValue && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="rounded-md p-1 text-neutral-400 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-white/[0.08] px-2.5 py-1 text-xs font-medium text-neutral-200 hover:bg-orange-500 hover:text-white transition-colors disabled:opacity-50"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex shrink-0 items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-400" />
          <label htmlFor="stock-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="stock-sort"
            value={sort}
            disabled={isPending}
            onChange={(e) =>
              navigate({ sort: e.target.value as StockInventorySort })
            }
            className="rounded-xl border border-white/[0.08] bg-[#0a0a0c] px-3 py-2.5 text-xs font-medium text-neutral-200 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.value;
            const count = summary[opt.countKey];
            return (
              <button
                key={opt.value}
                type="button"
                disabled={isPending}
                onClick={() => navigate({ filter: opt.value })}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all disabled:opacity-60 ${
                  isActive
                    ? opt.activeClass
                    : "border-white/[0.07] bg-[#0d0d0f] text-neutral-400 hover:border-white/[0.14] hover:text-neutral-200"
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? "bg-black/40 text-current"
                      : "bg-white/[0.06] text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {isPending && (
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-400" />
            Updating...
          </span>
        )}
      </div>
    </div>
  );
}
