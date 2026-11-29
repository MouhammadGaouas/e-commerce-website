import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatDZD } from "@/lib/format";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";

interface ProductCardProps {
  product: Product;
} 

export default function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;

  return (
    <div className="group flex flex-col rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] overflow-hidden shadow-lg shadow-black/30 hover:border-white/[0.15] transition-all duration-300">
      {/* Product Image Container */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full overflow-hidden bg-[#0a0a0c]"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-600 bg-[#0a0a0c]">
            <ShoppingBag className="h-12 w-12" />
          </div>
        )}

        {/* Stock / Category Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#0a0a0a]/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-neutral-300 border border-white/[0.08]">
            {product.category}
          </span>
        </div>

        {isOutOfStock && (
          <div className="absolute inset-0 bg-[#0a0a0a]/75 backdrop-blur-[2px] flex items-center justify-center">
            <span className="rounded-lg bg-red-500/15 border border-red-500/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-300">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Card Info Content */}
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.id}`} className="group-hover:text-orange-400 transition-colors">
          <h3 className="font-semibold text-neutral-100 text-base line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-neutral-400 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price & Stock Status Row */}
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-white tracking-tight tabular-nums">
              {formatDZD(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            {isOutOfStock ? (
              <span className="text-red-400 font-medium">Sold out</span>
            ) : isLowStock ? (
              <span className="text-amber-400 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                Only {product.stock} left
              </span>
            ) : (
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                In stock
              </span>
            )}
          </div>
        </div>

        {/* View Details Action Link */}
        <Link
          href={`/products/${product.id}`}
          className="mt-4 flex w-full items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-neutral-200 hover:border-orange-500/40 hover:bg-[#FF6B00] hover:text-white transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

