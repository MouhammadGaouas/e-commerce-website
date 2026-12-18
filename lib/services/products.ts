import { prisma } from "@/lib/prisma";
import type { Prisma, Product } from "@/generated/prisma/client";
import { productCreateSchema, productUpdateSchema } from "@/lib/validation/product";
import type { ProductCreateInput, ProductUpdateInput } from "@/lib/validation/product";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";

export type ListProductsParams = {
  category?: string;
  sort?: string;
  q?: string;
  page?: number;
  limit?: number;
};

export type ProductListResult = {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export async function listProducts(params: ListProductsParams): Promise<ProductListResult> {
  const category = params.category;
  const sort = params.sort;
  const q = params.q;
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(50, Math.max(1, params.limit ?? 20));

  const where: Prisma.ProductWhereInput = {};

  if (category && category !== "all") {
    where.category = { equals: category, mode: "insensitive" };
  }

  if (q && q.trim()) {
    where.OR = [
      { name: { contains: q.trim(), mode: "insensitive" } },
      { description: { contains: q.trim(), mode: "insensitive" } },
    ];
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === "price_asc"
      ? { price: "asc" }
      : sort === "price_desc"
        ? { price: "desc" }
        : { createdAt: "desc" };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getProductById(id: string): Promise<Product | null> {
  return prisma.product.findUnique({ where: { id } });
}

export async function createProduct(input: ProductCreateInput): Promise<Product | null> {
  const parsed = productCreateSchema.safeParse(input);
  if (!parsed.success) {
    return null;
  }

  return prisma.product.create({
    data: {
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      image: parsed.data.image,
      stock: parsed.data.stock,
      category: parsed.data.category,
    },
  });
}

export async function updateProduct(id: string, input: ProductUpdateInput): Promise<Product | null> {
  const parsed = productUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return null;
  }

  return prisma.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } });
    if (!existing) {
      return null;
    }

    return tx.product.update({
      where: { id },
      data: {
        ...(parsed.data.name !== undefined && { name: parsed.data.name }),
        ...(parsed.data.description !== undefined && { description: parsed.data.description }),
        ...(parsed.data.price !== undefined && { price: parsed.data.price }),
        ...(parsed.data.image !== undefined && { image: parsed.data.image }),
        ...(parsed.data.stock !== undefined && { stock: parsed.data.stock }),
        ...(parsed.data.category !== undefined && { category: parsed.data.category }),
      },
    });
  });
}

export async function deleteProduct(id: string): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } });
    if (!existing) {
      return false;
    }

    await tx.product.delete({ where: { id } });
    return true;
  });
}

export type StockAdjustmentAction = "add" | "remove" | "set";

export type StockAdjustmentResult =
  | { ok: true; product: Product }
  | { ok: false; error: "PRODUCT_NOT_FOUND" | "INSUFFICIENT_STOCK" };

export async function adjustStock(
  id: string,
  action: StockAdjustmentAction,
  quantity: number
): Promise<StockAdjustmentResult> {
  try {
    const updated = await prisma.$transaction(async (tx) => {
      const existing = await tx.product.findUnique({ where: { id } });
      if (!existing) {
        throw new Error("PRODUCT_NOT_FOUND");
      }

      if (action === "add") {
        return tx.product.update({
          where: { id },
          data: { stock: { increment: quantity } },
        });
      }

      if (action === "remove") {
        return tx.product.update({
          where: { id, stock: { gte: quantity } },
          data: { stock: { decrement: quantity } },
        });
      }

      return tx.product.update({
        where: { id },
        data: { stock: quantity },
      });
    });

    return { ok: true, product: updated };
  } catch (error) {
    const prismaError = error as { code?: string; message?: string };
    if (prismaError.message === "PRODUCT_NOT_FOUND") {
      return { ok: false, error: "PRODUCT_NOT_FOUND" };
    }
    if (prismaError.code === "P2025") {
      return { ok: false, error: "INSUFFICIENT_STOCK" };
    }
    throw error;
  }
}

export type StockInventoryFilter = "all" | "in_stock" | "low_stock" | "out_of_stock";
export type StockInventorySort = "stock_asc" | "stock_desc" | "name_asc";

export type StockInventoryParams = {
  q?: string;
  filter?: StockInventoryFilter;
  sort?: StockInventorySort;
  page?: number;
  limit?: number;
};

export type StockInventorySummary = {
  total: number;
  inStock: number;
  lowStock: number;
  outOfStock: number;
  totalUnits: number;
};

export type StockInventoryResult = {
  products: Product[];
  summary: StockInventorySummary;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export async function listStockInventory(
  params: StockInventoryParams
): Promise<StockInventoryResult> {
  const q = params.q?.trim();
  const filter = params.filter ?? "all";
  const sort = params.sort ?? "stock_asc";
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(50, Math.max(1, params.limit ?? 20));

  const where: Prisma.ProductWhereInput = {};

  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { id: { contains: q, mode: "insensitive" } },
    ];
  }

  if (filter === "in_stock") {
    where.stock = { gt: LOW_STOCK_THRESHOLD };
  } else if (filter === "low_stock") {
    where.stock = { gt: 0, lte: LOW_STOCK_THRESHOLD };
  } else if (filter === "out_of_stock") {
    where.stock = { lte: 0 };
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === "stock_desc"
      ? { stock: "desc" }
      : sort === "name_asc"
        ? { name: "asc" }
        : { stock: "asc" };

  const [
    totalAll,
    inStockCount,
    lowStockCount,
    outOfStockCount,
    unitsAggregate,
    filteredTotal,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { stock: { gt: LOW_STOCK_THRESHOLD } } }),
    prisma.product.count({
      where: { stock: { gt: 0, lte: LOW_STOCK_THRESHOLD } },
    }),
    prisma.product.count({ where: { stock: { lte: 0 } } }),
    prisma.product.aggregate({ _sum: { stock: true } }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredTotal / limit));
  const safePage = Math.min(page, totalPages);

  const products = await prisma.product.findMany({
    where,
    orderBy,
    skip: (safePage - 1) * limit,
    take: limit,
  });

  return {
    products,
    summary: {
      total: totalAll,
      inStock: inStockCount,
      lowStock: lowStockCount,
      outOfStock: outOfStockCount,
      totalUnits: unitsAggregate._sum.stock ?? 0,
    },
    pagination: {
      page: safePage,
      limit,
      total: filteredTotal,
      totalPages,
    },
  };
}
