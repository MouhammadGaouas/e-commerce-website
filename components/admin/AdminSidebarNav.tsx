"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  SlidersHorizontal,
  ArrowUpRight,
} from "lucide-react";

const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/admin/orders", icon: Package },
  { label: "Products", href: "/admin/products", icon: ShoppingCart },
  { label: "Stock", href: "/admin/stock", icon: SlidersHorizontal },
];

export default function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin navigation"
      className="flex flex-col gap-1 rounded-2xl border border-white/[0.07] bg-[#111114] p-3 shadow-xl shadow-black/40"
    >
      <div className="px-3 pt-1.5 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          Overview
        </p>
      </div>

      <div className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
        {adminLinks.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(`${link.href}/`);
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`group flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "border border-orange-500/25 bg-gradient-to-r from-orange-500/15 to-orange-500/5 text-orange-400 shadow-sm"
                  : "border border-transparent text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-100"
              }`}
            >
              <Icon
                className={`h-4 w-4 transition-colors ${
                  isActive
                    ? "text-orange-400"
                    : "text-neutral-500 group-hover:text-neutral-300"
                }`}
              />
              <span>{link.label}</span>
              {isActive && (
                <span className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-orange-400 lg:block" />
              )}
            </Link>
          );
        })}
      </div>

      <div className="my-2 border-t border-white/[0.06]" />

      <div className="px-3 pb-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          Storefront
        </p>
      </div>

      <Link
        href="/dashboard"
        className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-100 transition-all"
      >
        <span className="flex items-center gap-2.5">
          <ShoppingCart className="h-4 w-4 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
          Back to store
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
      </Link>
    </nav>
  );
}
