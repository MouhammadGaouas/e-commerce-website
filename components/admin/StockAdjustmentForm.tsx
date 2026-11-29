"use client";

import { useActionState, useState } from "react";
import { AlertTriangle, Check, X } from "lucide-react";
import {
  adjustProductStock,
  type AdminStockActionState,
} from "@/app/admin/actions";

interface StockAdjustmentFormProps {
  productId: string;
  productName: string;
  currentStock: number;
}

type StockAction = "add" | "remove" | "set";

const ACTION_OPTIONS: { value: StockAction; symbol: string; label: string }[] = [
  { value: "add", symbol: "+", label: "Add stock" },
  { value: "remove", symbol: "−", label: "Remove stock" },
  { value: "set", symbol: "=", label: "Set exact stock" },
];

export default function StockAdjustmentForm({
  productId,
  productName,
  currentStock,
}: StockAdjustmentFormProps) {
  const [action, setAction] = useState<StockAction>("add");
  const [quantityInput, setQuantityInput] = useState<string>("1");
  const [isDirty, setIsDirty] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const [state, formAction, isPending] = useActionState(
    async (prevState: AdminStockActionState, formData: FormData) => {
      setConfirming(false);
      const result = await adjustProductStock(prevState, formData);
      if (result.status === "success") {
        setIsDirty(false);
      }
      return result;
    },
    { status: null, message: undefined }
  );

  const parsedQty = Number(quantityInput);
  const isValidQty =
    quantityInput.trim() !== "" &&
    Number.isInteger(parsedQty) &&
    parsedQty >= (action === "set" ? 0 : 1);

  const projectedStock = !isValidQty
    ? currentStock
    : action === "add"
      ? currentStock + parsedQty
      : action === "remove"
        ? Math.max(0, currentStock - parsedQty)
        : parsedQty;

  const isInsufficientRemove =
    action === "remove" && isValidQty && parsedQty > currentStock;
  const isDestructive =
    action === "remove" || (action === "set" && projectedStock < currentStock);

  const handleActionChange = (nextAction: StockAction) => {
    setAction(nextAction);
    setConfirming(false);
    setIsDirty(true);
    if (nextAction === "set") {
      setQuantityInput(String(currentStock));
    } else if (quantityInput === "0" || Number(quantityInput) < 1) {
      setQuantityInput("1");
    }
  };

  const showPreview = (isFocused || isDirty) && isValidQty;

  return (
    <div className="relative inline-flex flex-col items-end">
      <form
        action={formAction}
        className="inline-flex h-8 items-center rounded-lg border border-white/[0.08] bg-[#0a0a0c] p-0.5 transition-colors focus-within:border-white/[0.18]"
      >
        <input type="hidden" name="productId" value={productId} />
        <input type="hidden" name="action" value={action} />

        {/* Compact Mode Select (+ / - / =) */}
        <select
          value={action}
          disabled={isPending}
          onChange={(e) => handleActionChange(e.target.value as StockAction)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label={`Adjustment mode for ${productName}`}
          className="h-full cursor-pointer rounded-md bg-transparent pl-2 pr-1 text-xs font-semibold text-neutral-300 focus:outline-none disabled:opacity-50"
        >
          {ACTION_OPTIONS.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              title={opt.label}
              className="bg-[#141417] text-neutral-100"
            >
              {opt.symbol}
            </option>
          ))}
        </select>

        <div className="mx-1 h-4 w-px bg-white/[0.08]" />

        {/* Compact Numeric Input */}
        <input
          name="quantity"
          type="number"
          min={action === "set" ? 0 : 1}
          step={1}
          required
          value={quantityInput}
          onChange={(e) => {
            setQuantityInput(e.target.value);
            setIsDirty(true);
            setConfirming(false);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isPending}
          aria-label={`Quantity for ${productName}`}
          className="h-full w-14 bg-transparent px-1.5 text-right font-mono text-xs text-white tabular-nums focus:outline-none disabled:opacity-50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />

        {/* Checkmark Submit / Inline Confirm */}
        {confirming ? (
          <div className="ml-1 flex items-center gap-0.5">
            <button
              type="submit"
              disabled={isPending || !isValidQty || isInsufficientRemove}
              title="Confirm adjustment"
              aria-label={`Confirm stock adjustment for ${productName}`}
              className="flex h-6 w-6 items-center justify-center rounded-md bg-red-600 text-white hover:bg-red-500 disabled:opacity-40 transition-colors"
            >
              <Check className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => setConfirming(false)}
              title="Cancel"
              aria-label="Cancel stock adjustment"
              className="flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 hover:bg-white/[0.08] hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : isDestructive ? (
          <button
            type="button"
            disabled={isPending || !isValidQty || isInsufficientRemove}
            onClick={() => setConfirming(true)}
            title="Apply stock adjustment"
            aria-label={`Apply stock adjustment for ${productName}`}
            className={`ml-1 flex h-6 w-6 items-center justify-center rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
              isDirty
                ? "bg-[#FF6B00] text-white hover:bg-[#e56000]"
                : "bg-white/[0.06] text-neutral-400 hover:bg-white/[0.12] hover:text-neutral-200"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isPending || !isValidQty}
            title="Apply stock adjustment"
            aria-label={`Apply stock adjustment for ${productName}`}
            className={`ml-1 flex h-6 w-6 items-center justify-center rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
              isDirty
                ? "bg-[#FF6B00] text-white hover:bg-[#e56000]"
                : "bg-white/[0.06] text-neutral-400 hover:bg-white/[0.12] hover:text-neutral-200"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
          </button>
        )}
      </form>

      {/* Floating preview tooltip (only when focused or dirty) */}
      {showPreview && !isInsufficientRemove && (
        <div className="pointer-events-none absolute -top-7 right-0 z-20 whitespace-nowrap rounded-md border border-white/[0.1] bg-[#18181c] px-2 py-0.5 text-[10px] font-medium text-neutral-300 shadow-lg shadow-black/50">
          New stock:{" "}
          <span
            className={`font-mono font-semibold tabular-nums ${
              projectedStock <= 0
                ? "text-red-400"
                : projectedStock < currentStock
                  ? "text-amber-400"
                  : projectedStock > currentStock
                    ? "text-emerald-400"
                    : "text-neutral-200"
            }`}
          >
            {currentStock} &rarr; {projectedStock}
          </span>
        </div>
      )}

      {/* Compact inline error / feedback */}
      {isInsufficientRemove && (
        <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-red-400">
          <AlertTriangle className="h-3 w-3" />
          Max {currentStock}
        </span>
      )}
      {!isInsufficientRemove && state.status === "error" && state.message && (
        <span
          role="alert"
          className="mt-1 inline-flex items-center gap-1 text-[10px] text-red-400"
        >
          <AlertTriangle className="h-3 w-3" />
          {state.message}
        </span>
      )}
    </div>
  );
}
