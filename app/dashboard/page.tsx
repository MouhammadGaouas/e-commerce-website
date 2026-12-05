import Link from "next/link";
import { ChevronRight, Package } from "lucide-react";
import { requireVerifiedSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { formatDZD } from "@/lib/format";
import { formatOrderDate } from "@/lib/format";

export const metadata = {
  title: "My Orders | ModernStore",
  description: "View your order history and current status.",
};

export default async function DashboardPage() {
  const session = await requireVerifiedSession();

  const [orders, orderCount] = await Promise.all([
    prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { items: { include: { product: true } } },
    }),
    prisma.order.count({ where: { userId: session.user.id } }),
  ]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-neutral-400">
          <Link href="/" className="transition-colors hover:text-neutral-200">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-neutral-600" />
          <span className="text-neutral-200 font-semibold">My Orders</span>
        </nav>

        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/[0.07] pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Track your order history and status.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141417] px-4 py-2 text-sm font-medium text-neutral-300 hover:border-white/[0.16] hover:text-white transition-all"
          >
            Continue Shopping
            <ChevronRight className="h-4 w-4 text-orange-400" />
          </Link>
        </div>

        <p className="text-sm font-medium text-neutral-300 mb-6">
          {orderCount} {orderCount === 1 ? "order" : "orders"} placed
        </p>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-[#111114] p-16 text-center">
            <div className="rounded-full bg-white/[0.04] p-4 text-neutral-500 mb-4">
              <Package className="h-10 w-10" />
            </div>
            <h3 className="text-lg font-semibold text-white">No orders yet</h3>
            <p className="mt-1 text-sm text-neutral-400 max-w-sm">
              Your order history will appear here once you place an order.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e56000] transition-colors shadow-md shadow-orange-500/20"
            >
              <ChevronRight className="h-4 w-4" />
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] shadow-lg shadow-black/30">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.06] bg-[#111114]">
                  <tr className="text-[11px] uppercase tracking-wider text-neutral-500">
                    <th className="px-5 py-3.5 font-semibold">Order</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Total</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {orders.map((order) => {
                    const statusColors: Record<string, string> = {
                      PENDING: "text-amber-400",
                      CONFIRMED: "text-orange-400",
                      SHIPPED: "text-sky-400",
                      DELIVERED: "text-emerald-400",
                      CANCELLED: "text-red-400",
                    };
                    return (
                      <tr
                        key={order.id}
                        className="hover:bg-white/[0.025] transition-colors"
                      >
                        <td className="px-5 py-3.5">
                          <p className="font-mono text-xs font-medium text-white">
                            {order.id}
                          </p>
                          <p className="mt-0.5 text-xs text-neutral-500">
                            {(order.items ?? []).reduce(
                              (sum, item) => sum + item.quantity,
                              0
                            )}{" "}
                            {(order.items ?? []).length === 1
                              ? "item"
                              : "items"}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold text-white tabular-nums whitespace-nowrap">
                          {formatDZD(Number(order.total))}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                              statusColors[order.status]
                            } border-[${statusColors[order.status]}]/30 bg-[${statusColors[order.status]}]/10`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-neutral-400 whitespace-nowrap">
                          {formatOrderDate(order.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
