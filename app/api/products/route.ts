import { NextRequest, NextResponse } from "next/server";
import { jsonError, logError } from "@/lib/errors";
import { requireAdminApi } from "@/lib/session";
import { productCreateSchema } from "@/lib/validation/product";
import { createProduct, listProducts } from "@/lib/services/products";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const sort = searchParams.get("sort");
    const q = searchParams.get("q");
    const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? 20) || 20));

    const { products, pagination } = await listProducts({
      category: category ?? undefined,
      sort: sort ?? undefined,
      q: q ?? undefined,
      page,
      limit,
    });

    return NextResponse.json({
      products,
      pagination,
    });
  } catch (error) {
    logError("products:get", error);
    return jsonError("Internal server error", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdminApi();
    if (!auth.user) {
      return auth.response;
    }

    const body = await request.json();
    const parsed = productCreateSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError("Validation failed", 400);
    }

    const product = await createProduct({
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      image: parsed.data.image,
      stock: parsed.data.stock,
      category: parsed.data.category,
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    logError("products:post", error);
    return jsonError("Internal server error", 500);
  }
}
