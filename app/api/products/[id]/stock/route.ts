import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/session";
import { adjustStock } from "@/lib/services/products";
import { stockAdjustmentSchema } from "@/lib/validation/product";
import { jsonError, logError } from "@/lib/errors";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAdminApi();
    if (!auth.user) {
      return auth.response;
    }

    const { id } = await params;

    const body = await request.json();
    const parsed = stockAdjustmentSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400);
    }

    const result = await adjustStock(id, parsed.data.action, parsed.data.quantity);

    if (!result.ok) {
      if (result.error === "PRODUCT_NOT_FOUND") {
        return jsonError("Product not found", 404);
      }
      return jsonError("Insufficient stock", 409);
    }

    return NextResponse.json({ product: result.product });
  } catch (error) {
    logError("products:stock-patch", error);
    return jsonError("Internal server error", 500);
  }
}
