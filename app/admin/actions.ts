"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/session";
import { updateOrderStatus } from "@/lib/services/orders";
import { adjustStock } from "@/lib/services/products";
import type { OrderStatus } from "@/generated/prisma/enums";

export interface AdminOrderActionState {
  status: "success" | "error" | null;
  message?: string;
}

export async function changeOrderStatus(
  _prevState: AdminOrderActionState,
  formData: FormData
): Promise<AdminOrderActionState> {
  await requireAdmin();

  const orderId = String(formData.get("orderId") ?? "");
  const status = String(formData.get("status") ?? "") as OrderStatus;

  const result = await updateOrderStatus(orderId, status);

  if (!result.ok) {
    return {
      status: "error",
      message: result.error === "ORDER_NOT_FOUND" ? "Order not found." : "Invalid status.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/orders");

  return { status: "success", message: "Order status updated successfully." };
}

export interface AdminStockActionState {
  status: "success" | "error" | null;
  message?: string;
}

export async function adjustProductStock(
  _prevState: AdminStockActionState,
  formData: FormData
): Promise<AdminStockActionState> {
  await requireAdmin();

  const productId = String(formData.get("productId") ?? "");
  const action = String(formData.get("action") ?? "") as "add" | "remove" | "set";
  const quantity = Number(formData.get("quantity") ?? "0");

  if (!productId) {
    return { status: "error", message: "Product id is required." };
  }

  if (!["add", "remove", "set"].includes(action)) {
    return { status: "error", message: "Invalid stock action." };
  }

  const minQuantity = action === "set" ? 0 : 1;
  if (!Number.isInteger(quantity) || quantity < minQuantity) {
    return {
      status: "error",
      message:
        action === "set"
          ? "Quantity must be a non-negative integer."
          : "Quantity must be a positive integer.",
    };
  }

  const result = await adjustStock(productId, action, quantity);

  if (!result.ok) {
    if (result.error === "PRODUCT_NOT_FOUND") {
      return { status: "error", message: "Product not found." };
    }
    return { status: "error", message: "Insufficient stock to remove." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/stock");
  revalidatePath("/admin/products");
  revalidatePath("/products");

  const actionVerb =
    action === "add" ? "added" : action === "remove" ? "removed" : "updated";

  return {
    status: "success",
    message: `Stock ${actionVerb} successfully.`,
  };
}
