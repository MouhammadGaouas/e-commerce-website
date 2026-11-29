import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { requireAdmin } from "@/lib/session";
import { listOrders } from "@/lib/services/orders";
import AdminOrdersTable from "@/components/admin/AdminOrdersTable";
import type { OrderStatus } from "@/generated/prisma/enums";

export const metadata = {
  title: "Admin Orders | ModernStore",
};

const orderStatuses: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const statusLabels: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireAdmin();

  const { status, page } = await searchParams;
  const statusFilter =
    status && orderStatuses.includes(status as OrderStatus)
      ? (status as OrderStatus)
      : undefined;
  const pageNumber = Math.max(1, Number(page ?? 1) || 1);

  const { orders, total, page: currentPage, totalPages } = await listOrders({
    status: statusFilter,
    page: pageNumber,
    pageSize: 10,
  });

  const pageHref = (pageParam?: number) => {
    const params = new URLSearchParams();
    if (statusFilter) {
      params.set("status", statusFilter);
    }
    if (pageParam && pageParam > 1) {
      params.set("page", String(pageParam));
    }
    const query = params.toString();
    return query ? `/admin/orders?${query}` : "/admin/orders";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Orders
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            {total} {total === 1 ? "order" : "orders"} found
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

      <div className="flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
            !statusFilter
              ? "border-orange-500/40 bg-orange-500/15 text-orange-300"
              : "border-white/[0.07] bg-[#141417] text-neutral-400 hover:border-white/[0.14] hover:text-white"
          }`}
        >
          All
        </Link>
        {orderStatuses.map((orderStatus) => (
          <Link
            key={orderStatus}
            href={`/admin/orders?status=${orderStatus}`}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              statusFilter === orderStatus
                ? "border-orange-500/40 bg-orange-500/15 text-orange-300"
                : "border-white/[0.07] bg-[#141417] text-neutral-400 hover:border-white/[0.14] hover:text-white"
            }`}
          >
            {statusLabels[orderStatus]}
          </Link>
        ))}
      </div>

      <AdminOrdersTable orders={orders} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-400 tabular-nums">
          Page <span className="font-medium text-neutral-200">{currentPage}</span> of{" "}
          <span className="font-medium text-neutral-200">{totalPages}</span>
        </p>
        <div className="flex items-center gap-2">
          {currentPage > 1 ? (
            <Link
              href={pageHref(currentPage - 1)}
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
          {currentPage < totalPages ? (
            <Link
              href={pageHref(currentPage + 1)}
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
      </div>
    </div>
  );
}
