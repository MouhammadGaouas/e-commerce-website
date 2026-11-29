import Link from "next/link";
import { ArrowRight, Package, Truck, User, Wallet } from "lucide-react";
import { requireAdmin } from "@/lib/session";
import { getPlatformStats } from "@/lib/services/orders";
import { formatDZD } from "@/lib/format";
import StatsCard from "@/components/dashboard/StatsCard";
import AdminOrdersTable from "@/components/admin/AdminOrdersTable";
import type { OrderStatus } from "@/generated/prisma/enums";

export const metadata = {
  title: "Admin Dashboard | ModernStore",
};

const statusStyles: Record<
  OrderStatus,
  { label: string; dotClass: string; textClass: string }
> = {
  PENDING: {
    label: "Pending",
    dotClass: "bg-amber-400",
    textClass: "text-amber-400",
  },
  CONFIRMED: {
    label: "Confirmed",
    dotClass: "bg-orange-400",
    textClass: "text-orange-400",
  },
  SHIPPED: {
    label: "Shipped",
    dotClass: "bg-sky-400",
    textClass: "text-sky-400",
  },
  DELIVERED: {
    label: "Delivered",
    dotClass: "bg-emerald-400",
    textClass: "text-emerald-400",
  },
  CANCELLED: {
    label: "Cancelled",
    dotClass: "bg-red-400",
    textClass: "text-red-400",
  },
};

const awaitingActionStatuses: OrderStatus[] = ["PENDING", "CONFIRMED"];

export default async function AdminDashboardPage() {
  await requireAdmin();

  const stats = await getPlatformStats();

  const awaitingActionCount = stats.ordersByStatus
    .filter((row) => awaitingActionStatuses.includes(row.status))
    .reduce((sum, row) => sum + row.count, 0);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Platform overview and order management.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-2 text-sm font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-all"
        >
          Back to store
          <ArrowRight className="h-4 w-4 text-orange-400" />
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          icon={<Wallet className="h-4 w-4" />}
          label="Total revenue"
          value={formatDZD(stats.totalRevenue)}
          hint="Excludes cancelled orders"
        />
        <StatsCard
          icon={<Package className="h-4 w-4" />}
          label="Total orders"
          value={String(stats.totalOrders)}
          hint="All placed orders"
        />
        <StatsCard
          icon={<User className="h-4 w-4" />}
          label="New users (30d)"
          value={String(stats.newUsers)}
          hint="Registered in the last 30 days"
        />
        <StatsCard
          icon={<Truck className="h-4 w-4" />}
          label="Awaiting action"
          value={String(awaitingActionCount)}
          hint="Pending or confirmed orders"
        />
      </div>

      {/* Orders by status */}
      <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-5 shadow-lg shadow-black/30">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Orders by status</h2>
          <span className="text-xs text-neutral-500 tabular-nums">
            {stats.totalOrders} total
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stats.ordersByStatus.map((row) => {
            const style = statusStyles[row.status];
            const share =
              stats.totalOrders > 0
                ? Math.round((row.count / stats.totalOrders) * 100)
                : 0;

            return (
              <Link
                key={row.status}
                href={`/admin/orders?status=${row.status}`}
                className="group rounded-xl border border-white/[0.06] bg-[#0d0d0f] px-4 py-3 transition-all hover:border-white/[0.14]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 group-hover:text-neutral-200">
                    <span className={`h-2 w-2 rounded-full ${style.dotClass}`} />
                    {style.label}
                  </span>
                  <span className="text-[11px] font-mono text-neutral-500 tabular-nums">
                    {share}%
                  </span>
                </div>
                <p
                  className={`mt-2 text-xl font-bold tracking-tight tabular-nums ${style.textClass}`}
                >
                  {row.count}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent orders */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Recent orders</h2>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors"
          >
            View all orders
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <AdminOrdersTable orders={stats.recentOrders} />
      </section>
    </div>
  );
}
