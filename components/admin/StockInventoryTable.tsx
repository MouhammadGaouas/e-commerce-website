"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Package,
  X,
} from "lucide-react";
import StockAdjustmentForm from "@/components/admin/StockAdjustmentForm";
import {
  getStockStatus,
  LOW_STOCK_THRESHOLD,
  STOCK_STATUS_LABELS,
} from "@/lib/constants";

export interface StockProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string | null;
}

interface StockInventoryTableProps {
  products: StockProductItem[];
}

function truncateId(id: string): string {
  if (id.length <= 12) return id;
  return `${id.slice(0, 5)}...${id.slice(-4)}`;
}

function getStockBarColor(stock: number): string {
  if (stock <= 0) return "bg-red-500";
  if (stock <= LOW_STOCK_THRESHOLD) return "bg-amber-500";
  return "bg-emerald-500";
}

function formatPriceNumber(amount: number): string {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function StockInventoryTable({
  products,
}: StockInventoryTableProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const allSelected =
    products.length > 0 && products.every((p) => selectedIds.has(p.id));

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(products.map((p) => p.id)));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopySelectedIds = async () => {
    if (selectedIds.size === 0) return;
    try {
      await navigator.clipboard.writeText(Array.from(selectedIds).join(", "));
      setCopiedId("__bulk__");
      setTimeout(() => {
        setCopiedId((current) => (current === "__bulk__" ? null : current));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-2.5">
      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-orange-500/25 bg-orange-500/10 px-4 py-2 text-xs">
          <span className="font-medium text-orange-300 tabular-nums">
            {selectedIds.size}{" "}
            {selectedIds.size === 1 ? "product" : "products"} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySelectedIds}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#141417] px-2.5 py-1 text-xs font-medium text-neutral-200 hover:text-white transition-colors"
            >
              {copiedId === "__bulk__" ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Copied IDs
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy IDs
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds(new Set())}
              aria-label="Clear selection"
              className="rounded-lg p-1 text-neutral-400 hover:bg-white/[0.06] hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] shadow-lg shadow-black/30">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-white/[0.06] bg-[#111114]">
              <tr className="text-[11px] uppercase tracking-wider text-neutral-500">
                <th className="w-11 px-4 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all products"
                    className="h-3.5 w-3.5 cursor-pointer rounded border-white/20 bg-[#0a0a0c] accent-[#FF6B00]"
                  />
                </th>
                <th className="px-4 py-3 text-left font-semibold">Product</th>
                <th className="px-4 py-3 text-left font-semibold">Category</th>
                <th className="px-4 py-3 text-right font-semibold">Price</th>
                <th className="px-4 py-3 text-right font-semibold">Stock</th>
                <th className="px-4 py-3 text-right font-semibold">
                  Quick Adjust
                </th>
                <th className="w-12 px-3 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {products.map((product) => {
                const status = getStockStatus(
                  product.stock,
                  LOW_STOCK_THRESHOLD
                );
                const statusConfig = STOCK_STATUS_LABELS[status];
                const isHealthy = status === "IN_STOCK";
                const barWidth = Math.min(
                  100,
                  Math.max(0, (product.stock / 25) * 100)
                );
                const isSelected = selectedIds.has(product.id);
                const isMenuOpen = openMenuId === product.id;

                return (
                  <tr
                    key={product.id}
                    className={`group h-[68px] transition-colors ${
                      isSelected
                        ? "bg-orange-500/[0.05] hover:bg-orange-500/[0.08]"
                        : "hover:bg-white/[0.03]"
                    }`}
                  >
                    {/* Selection checkbox */}
                    <td className="px-4 py-2.5 text-center align-middle">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRow(product.id)}
                        aria-label={`Select ${product.name}`}
                        className="h-3.5 w-3.5 cursor-pointer rounded border-white/20 bg-[#0a0a0c] accent-[#FF6B00]"
                      />
                    </td>

                    {/* Product + truncated ID with hover copy */}
                    <td className="px-4 py-2.5 align-middle">
                      <div className="flex items-center gap-3">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 rounded-lg border border-white/[0.08] bg-[#0a0a0c] object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0a0a0c] text-neutral-500">
                            <Package className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="max-w-[210px] truncate text-sm font-medium text-neutral-100 leading-tight">
                            {product.name}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span
                              title={product.id}
                              className="font-mono text-[11px] text-neutral-500"
                            >
                              {truncateId(product.id)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyId(product.id)}
                              title={`Copy ID: ${product.id}`}
                              aria-label={`Copy ID for ${product.name}`}
                              className="inline-flex items-center text-neutral-500 opacity-0 transition-opacity hover:text-neutral-200 group-hover:opacity-100 focus:opacity-100"
                            >
                              {copiedId === product.id ? (
                                <Check className="h-3 w-3 text-emerald-400" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-2.5 align-middle">
                      <span className="inline-flex rounded-md bg-white/[0.05] px-2 py-0.5 text-xs font-medium text-neutral-300">
                        {product.category}
                      </span>
                    </td>

                    {/* Price (Right-aligned, tabular-nums, muted unit) */}
                    <td className="px-4 py-2.5 text-right align-middle whitespace-nowrap">
                      <span className="font-semibold text-white tabular-nums">
                        {formatPriceNumber(product.price)}
                      </span>{" "}
                      <span className="text-xs opacity-70 text-neutral-400">
                        د.ج
                      </span>
                    </td>

                    {/* Merged Stock & Exception Status (Right-aligned) */}
                    <td className="px-4 py-2.5 text-right align-middle">
                      <div className="ml-auto flex w-28 flex-col items-end gap-1">
                        <div className="flex items-center gap-2">
                          {!isHealthy && (
                            <span
                              className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[10px] font-medium leading-none whitespace-nowrap ${statusConfig.className}`}
                            >
                              {statusConfig.label}
                            </span>
                          )}
                          <span className="font-mono text-sm font-semibold text-white tabular-nums leading-none">
                            {product.stock}
                          </span>
                        </div>
                        <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className={`h-full rounded-full transition-all ${getStockBarColor(product.stock)}`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Compact Single-Line Quick Adjust */}
                    <td className="px-4 py-2.5 text-right align-middle">
                      <StockAdjustmentForm
                        productId={product.id}
                        productName={product.name}
                        currentStock={product.stock}
                      />
                    </td>

                    {/* Subtle ••• Action Menu (visible on hover) */}
                    <td className="relative px-3 py-2.5 text-right align-middle">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId(isMenuOpen ? null : product.id)
                        }
                        aria-label={`More actions for ${product.name}`}
                        aria-expanded={isMenuOpen}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 transition-all hover:bg-white/[0.08] hover:text-white ${
                          isMenuOpen
                            ? "opacity-100 bg-white/[0.08] text-white"
                            : "opacity-0 group-hover:opacity-100 focus:opacity-100"
                        }`}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>

                      {isMenuOpen && (
                        <div
                          onMouseLeave={() => setOpenMenuId(null)}
                          className="absolute right-3 top-12 z-30 w-40 rounded-xl border border-white/[0.1] bg-[#18181c] p-1 text-left shadow-xl shadow-black/60"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              handleCopyId(product.id);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                          >
                            <Copy className="h-3.5 w-3.5 text-neutral-400" />
                            Copy product ID
                          </button>
                          <Link
                            href={`/products/${product.id}`}
                            onClick={() => setOpenMenuId(null)}
                            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
                            View in store
                          </Link>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
