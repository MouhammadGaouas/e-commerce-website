"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Minus, Plus } from "lucide-react";

interface AddToCartButtonProps {
  productId: string;
  stock: number;
}

export default function AddToCartButton({
  productId,
  stock,
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const isOutOfStock = stock <= 0;
  const router = useRouter();

  const handleAddToCart = async () => {
    if (isOutOfStock) return;

    setIsAdded(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      if (!res.ok) {
        throw new Error("Failed to add item to cart");
      }
      router.refresh();
    } catch {
    } finally {
      setTimeout(() => {
        setIsAdded(false);
      }, 2000);
    }
  };

  const increment = () => {
    if (quantity < stock) setQuantity((prev) => prev + 1);
  };

  const decrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  return (
    <div className="space-y-4" data-product-id={productId}>
      {/* Quantity Selector (when in stock) */}
      {!isOutOfStock && (
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Quantity
          </span>
          <div className="flex items-center rounded-xl border border-white/[0.08] bg-[#141417]">
            <button
              type="button"
              onClick={decrement}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="p-2.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center font-semibold text-sm text-white tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={increment}
              disabled={quantity >= stock}
              aria-label="Increase quantity"
              className="p-2.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}


      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className={`w-full py-3.5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-2.5 transition-all shadow-lg ${
          isOutOfStock
            ? "bg-white/[0.05] text-neutral-500 cursor-not-allowed border border-white/[0.07]"
            : isAdded
            ? "bg-emerald-600 text-white shadow-emerald-600/20"
            : "bg-[#FF6B00] hover:bg-[#e56000] text-white shadow-orange-500/20 active:scale-[0.99]"
        }`}
      >

        {isOutOfStock ? (
          "Currently Unavailable"
        ) : isAdded ? (
          <>
            <Check className="h-4 w-4 stroke-[3]" />
            Added to Cart!
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </>
        )}
      </button>
    </div>
  );
}

