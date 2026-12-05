import { NextRequest, NextResponse } from "next/server";
import { jsonError, logError } from "@/lib/errors";
import { requireAdminApi } from "@/lib/session";
import { listOrders } from "@/lib/services/orders";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdminApi();
    if (!auth.user) {
      return auth.response;
    }

    const { searchParams } = request.nextUrl;
    const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(searchParams.get("pageSize") ?? 20) || 20));

    const { orders, total, page: currentPage, totalPages } = await listOrders({
      page,
      pageSize,
    });

    return NextResponse.json({
      orders,
      pagination: {
        page: currentPage,
        pageSize,
        total,
        totalPages,
      },
    });
  } catch (error) {
    logError("admin:orders:get", error);
    return jsonError("Internal server error", 500);
  }
}
