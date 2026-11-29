/** Product categories used across navigation and catalog filters. */
export const CATEGORIES = ["Electronics", "Apparel", "Home"] as const;

/** Minimum password length for account creation. */
export const PASSWORD_MIN_LENGTH = 8;

/** Threshold below which a product is considered low stock. */
export const LOW_STOCK_THRESHOLD = 5;

/** Stock status labels derived from quantity and threshold. */
export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

export function getStockStatus(stock: number, threshold: number = LOW_STOCK_THRESHOLD): StockStatus {
  if (stock <= 0) return "OUT_OF_STOCK";
  if (stock <= threshold) return "LOW_STOCK";
  return "IN_STOCK";
}

export const STOCK_STATUS_LABELS: Record<StockStatus, { label: string; className: string }> = {
  IN_STOCK: {
    label: "In Stock",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  LOW_STOCK: {
    label: "Low Stock",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  },
  OUT_OF_STOCK: {
    label: "Out of Stock",
    className: "bg-red-500/10 text-red-400 border-red-500/30",
  },
};
