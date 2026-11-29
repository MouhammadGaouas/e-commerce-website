import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/session";
import {
  listStockInventory,
  type StockInventoryFilter,
  type StockInventorySort,
} from "@/lib/services/products";
import { formatDZD } from "@/lib/format";
import StockAdjustmentForm from "@/components/admin/StockAdjustmentForm";
import StockFiltersBar from "@/components/admin/StockFiltersBar";
import StockInventoryTable, {
  type StockProductItem,
} from "@/components/admin/StockInventoryTable";
import {
  getStockStatus,
  LOW_STOCK_THRESHOLD,
  STOCK_STATUS_LABELS,
} from "@/lib/constants";
import {
  Package,
  PackageCheck,
  AlertTriangle,
  PackageX,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const VALID_FILTERS: StockInventoryFilter[] = [
  "all",
  "in_stock",
  "low_stock",
  "out_of_stock",
];

const VALID_SORTS: StockInventorySort[] = [
  "stock_asc",
  "stock_desc",
  "name_asc",
];

export const metadata = {
  title: "Stock Management | ModernStore",
};

export default async function StockPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    filter?: string;
    sort?: string;
    page?: string;
  }>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const filterValue: StockInventoryFilter =
    params.filter && VALID_FILTERS.includes(params.filter as StockInventoryFilter)
      ? (params.filter as StockInventoryFilter)
      : "all";
  const sortValue: StockInventorySort =
    params.sort && VALID_SORTS.includes(params.sort as StockInventorySort)
      ? (params.sort as StockInventorySort)
      : "stock_asc";
  const pageNumber = Math.max(1, Number(params.page ?? 1) || 1);
  const pageSize = 20;

  const { products, summary, pagination } = await listStockInventory({
    q: q || undefined,
    filter: filterValue,
    sort: sortValue,
    page: pageNumber,
    limit: pageSize,
  });

  const serializedProducts: StockProductItem[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: Number(product.price),
    stock: product.stock,
    image: product.image,
  }));

  const createPageHref = (targetPage: number): string => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (filterValue !== "all") sp.set("filter", filterValue);
    if (sortValue !== "stock_asc") sp.set("sort", sortValue);
    if (targetPage > 1) sp.set("page", String(targetPage));
    const query = sp.toString();
    return query ? `/admin/stock?${query}` : "/admin/stock";
  };

  const createFilterHref = (targetFilter: StockInventoryFilter): string => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (targetFilter !== "all") sp.set("filter", targetFilter);
    if (sortValue !== "stock_asc") sp.set("sort", sortValue);
    const query = sp.toString();
    return query ? `/admin/stock?${query}` : "/admin/stock";
  };

  const startItem =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const endItem = Math.min(
    pagination.page * pagination.limit,
    pagination.total
  );
  const hasActiveFilters = Boolean(q) || filterValue !== "all";

  const statCards: {
    label: string;
    value: number;
    hint: string;
    filter: StockInventoryFilter;
    icon: typeof Package;
    iconBg: string;
    valueColor: string;
  }[] = [
    {
      label: "Total products",
      value: summary.total,
      hint: `${summary.totalUnits.toLocaleString()} total units`,
      filter: "all",
      icon: Package,
      iconBg: "border-orange-500/20 bg-orange-500/10 text-orange-400",
      valueColor: "text-white",
    },
    {
      label: "In stock",
      value: summary.inStock,
      hint: `More than ${LOW_STOCK_THRESHOLD} units`,
      filter: "in_stock",
      icon: PackageCheck,
      iconBg: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
      valueColor: "text-emerald-400",
    },
    {
      label: "Low stock",
      value: summary.lowStock,
      hint: `1–${LOW_STOCK_THRESHOLD} units remaining`,
      filter: "low_stock",
      icon: AlertTriangle,
      iconBg: "border-amber-500/20 bg-amber-500/10 text-amber-400",
      valueColor: "text-amber-400",
    },
    {
      label: "Out of stock",
      value: summary.outOfStock,
      hint: "Needs restocking",
      filter: "out_of_stock",
      icon: PackageX,
      iconBg: "border-red-500/20 bg-red-500/10 text-red-400",
      valueColor: "text-red-400",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Stock Management
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Monitor inventory levels and adjust stock across all products.
          </p>
        </div>

        <Link
          href="/admin/dashboard"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-2 text-sm font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-all"
        >
          Back to dashboard
          <ArrowRight className="h-4 w-4 text-orange-400" />
        </Link>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          const isSelected = filterValue === card.filter;
          return (
            <Link
              key={card.filter}
              href={createFilterHref(card.filter)}
              className={`group rounded-2xl border bg-gradient-to-b from-[#16161a] to-[#121215] p-5 shadow-lg shadow-black/30 transition-all ${
                isSelected
                  ? "border-orange-500/40 ring-1 ring-orange-500/20"
                  : "border-white/[0.07] hover:border-white/[0.14]"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                  {card.label}
                </p>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <p
                  className={`text-2xl font-bold tracking-tight tabular-nums ${card.valueColor}`}
                >
                  {card.value}
                </p>
                {isSelected && (
                  <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 text-[10px] font-medium text-orange-300">
                    Active
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs text-neutral-500">{card.hint}</p>
            </Link>
          );
        })}
      </div>

      {/* Search & filters */}
      <StockFiltersBar
        q={q}
        filter={filterValue}
        sort={sortValue}
        summary={summary}
      />

      {/* Empty state or Inventory list */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-[#111114] p-12 text-center">
          <div className="rounded-full bg-white/[0.04] p-4 text-neutral-500">
            <PackageX className="h-10 w-10" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-white">
            No products found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-neutral-400">
            {hasActiveFilters
              ? "No products match your current search or stock filter."
              : "Your product catalog is currently empty."}
          </p>
          {hasActiveFilters && (
            <Link
              href="/admin/stock"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#16161a] px-4 py-2 text-xs font-medium text-neutral-200 hover:border-orange-500/40 hover:text-white transition-all"
            >
              Clear filters
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block">
            <StockInventoryTable products={serializedProducts} />
          </div>

          {/* Mobile card list */}
          <div className="space-y-3 md:hidden">
            {products.map((product) => {
              const status = getStockStatus(product.stock, LOW_STOCK_THRESHOLD);
              const config = STOCK_STATUS_LABELS[status];
              return (
                <div
                  key={product.id}
                  className="space-y-4 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-4 shadow-lg shadow-black/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-lg border border-white/[0.08] bg-[#0a0a0c] object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0a0a0c] text-neutral-500">
                          <Package className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-medium text-neutral-100">
                          {product.name}
                        </p>
                        <p className="text-xs text-neutral-400">
                          {product.category} &middot;{" "}
                          {formatDZD(Number(product.price))}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${config.className}`}
                    >
                      {config.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className="text-xs text-neutral-400">
                      Current stock:{" "}
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {product.stock}
                      </span>
                    </span>
                    <span className="max-w-[140px] truncate font-mono text-[11px] text-neutral-500">
                      {product.id}
                    </span>
                  </div>

                  <StockAdjustmentForm
                    productId={product.id}
                    productName={product.name}
                    currentStock={product.stock}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Pagination */}
      {pagination.total > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-neutral-400 tabular-nums">
            Showing{" "}
            <span className="font-medium text-neutral-200">{startItem}</span>
            &ndash;
            <span className="font-medium text-neutral-200">{endItem}</span> of{" "}
            <span className="font-medium text-neutral-200">
              {pagination.total}
            </span>{" "}
            {pagination.total === 1 ? "product" : "products"} (Page{" "}
            {pagination.page} of {pagination.totalPages})
          </p>
          {pagination.totalPages > 1 && (
            <div className="flex items-center gap-2">
              {pagination.page > 1 ? (
                <Link
                  href={createPageHref(pagination.page - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-all"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-xl border border-white/[0.05] bg-[#111114] px-3 py-1.5 text-xs font-medium text-neutral-600">
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </span>
              )}
              {pagination.page < pagination.totalPages ? (
                <Link
                  href={createPageHref(pagination.page + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-all"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-xl border border-white/[0.05] bg-[#111114] px-3 py-1.5 text-xs font-medium text-neutral-600">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
