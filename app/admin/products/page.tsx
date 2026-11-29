import { PackageX } from "lucide-react";
import { requireAdmin } from "@/lib/session";
import { listProducts } from "@/lib/services/products";
import { formatDZD } from "@/lib/format";

export const metadata = {
  title: "Admin Products | ModernStore",
};

export default async function AdminProductsPage() {
  await requireAdmin();

  const { products, pagination } = await listProducts({ page: 1, limit: 50 });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            {pagination.total}{" "}
            {pagination.total === 1 ? "product" : "products"} in catalog
          </p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-[#111114] p-16 text-center">
          <div className="rounded-full bg-white/[0.04] p-4 text-neutral-500">
            <PackageX className="h-10 w-10" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-white">
            No products found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-neutral-400">
            The catalog is empty or no products match the current filters.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] shadow-lg shadow-black/30">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/[0.06] bg-[#111114]">
                <tr className="text-[11px] uppercase tracking-wider text-neutral-500">
                  <th className="px-5 py-3.5 font-semibold">Product</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 font-semibold">Price</th>
                  <th className="px-5 py-3.5 font-semibold">Stock</th>
                  <th className="px-5 py-3.5 font-semibold text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-white/[0.025] transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-white">{product.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-neutral-500">
                        {product.id}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-md bg-white/[0.05] px-2 py-1 text-xs font-medium text-neutral-300">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-white tabular-nums">
                      {formatDZD(product.price)}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-neutral-300 tabular-nums">
                      {product.stock}
                    </td>
                    <td className="px-5 py-3.5 text-right text-xs text-neutral-500">
                      {/* TODO(admin): create/edit product UI backed by POST/PUT/DELETE /api/products and lib/services/products.ts. Build app/admin/products/new and app/admin/products/[id] pages. */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
