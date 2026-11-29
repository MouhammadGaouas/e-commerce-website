import { formatDZD, formatOrderDate } from "@/lib/format";
import OrderStatusSelect from "@/components/admin/OrderStatusSelect";
import type { AdminOrder } from "@/lib/services/orders";
import type { OrderStatus } from "@/generated/prisma/enums";

const statusStyles: Record<OrderStatus, { label: string; className: string }> = {
  PENDING: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  },
  CONFIRMED: {
    label: "Confirmed",
    className: "bg-orange-500/10 text-orange-400 border-orange-500/25",
  },
  SHIPPED: {
    label: "Shipped",
    className: "bg-sky-500/10 text-sky-400 border-sky-500/25",
  },
  DELIVERED: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-red-500/10 text-red-400 border-red-500/25",
  },
};

export default function AdminOrdersTable({ orders }: { orders: AdminOrder[] }) {
  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-6 shadow-lg shadow-black/30">
        <p className="text-sm text-neutral-400">No orders found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] shadow-lg shadow-black/30">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.06] bg-[#111114]">
            <tr className="text-[11px] uppercase tracking-wider text-neutral-500">
              <th className="px-5 py-3.5 font-semibold">Order</th>
              <th className="px-5 py-3.5 font-semibold">Customer</th>
              <th className="px-5 py-3.5 font-semibold">Total</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold">Date</th>
              <th className="px-5 py-3.5 font-semibold text-right">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {orders.map((order) => {
              const status = statusStyles[order.status];
              const customerName =
                order.user?.name ?? order.user?.email ?? "Unknown";
              const customerEmail = order.user?.email;
              const itemCount = (order.items ?? []).reduce(
                (sum, item) => sum + item.quantity,
                0
              );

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
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-neutral-200">
                      {customerName}
                    </p>
                    {customerEmail && (
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {customerEmail}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-white tabular-nums whitespace-nowrap">
                    {formatDZD(order.total)}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-neutral-400 whitespace-nowrap">
                    {formatOrderDate(order.createdAt)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <OrderStatusSelect
                      orderId={order.id}
                      status={order.status}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
