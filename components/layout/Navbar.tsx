"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingCart,
  LogOut,
  LayoutDashboard,
  SlidersHorizontal,
  Menu,
  X,
  Search,
  User,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { CATEGORIES } from "@/lib/constants";

interface NavbarProps {
  cartItemCount?: number;
}

export default function Navbar({ cartItemCount = 0 }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on path change during render
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }

  // Click outside to close user dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setIsUserMenuOpen(false);
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  const navLinks = [
    { label: "All Products", href: "/products" },
    ...CATEGORIES.map((category) => ({
      label: category,
      href: `/products?category=${encodeURIComponent(category)}`,
    })),
  ];

  // Minimal navbar presentation on dedicated authentication pages
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B00] text-white font-bold text-lg shadow-md shadow-orange-500/20 group-hover:bg-[#e56000] transition-colors">
              M
            </span>
            <span className="font-semibold text-lg tracking-tight text-white group-hover:text-orange-400 transition-colors">
              ModernStore
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          {!isAuthPage && (
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        {/* Desktop Search Bar */}
        {!isAuthPage && (
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center relative w-72"
          >
            <Search className="absolute left-3 h-4 w-4 text-neutral-500 pointer-events-none" />
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-[#111114] py-1.5 pl-9 pr-4 text-sm text-neutral-100 placeholder-neutral-500 transition-all focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </form>
        )}

        {/* Right Action Icons (Cart & Auth) */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Cart Icon Button */}
          {!isAuthPage && (
            <Link
              href="/cart"
              aria-label="View Shopping Cart"
              className="relative p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF6B00] text-[11px] font-bold text-white tabular-nums shadow-sm">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
          )}

          {/* Dashboard link (right-side menu) */}
          {session?.user && !isAuthPage && (
            <Link
              href="/dashboard"
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <LayoutDashboard className="h-5 w-5" />
            </Link>
          )}

          {/* Admin link (admins only) */}
          {session?.user?.role === "admin" && !isAuthPage && (
            <Link
              href="/admin/dashboard"
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.05] transition-colors"
              title="Admin dashboard"
            >
              <SlidersHorizontal className="h-5 w-5" />
            </Link>
          )}

          {/* Authentication State */}
          {isPending ? (
            <div className="h-8 w-20 animate-pulse rounded-lg bg-white/[0.06]" />
          ) : session?.user? (
            /* Logged In User Dropdown Menu */
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/[0.05] focus:outline-none text-neutral-200 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16161a] border border-white/[0.1] text-xs font-semibold text-white">
                  {session.user.name
                    ? session.user.name.charAt(0).toUpperCase()
                    : "U"}
                </div>
                <span className="hidden sm:inline-block text-xs font-medium max-w-[120px] truncate text-neutral-200">
                  {session.user.name || session.user.email}
                </span>
              </button>

              {/* User Dropdown Popup */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-white/[0.08] bg-[#141417] p-2 shadow-2xl shadow-black/60 z-50">
                  <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                    <p className="text-xs font-medium text-neutral-100 truncate">
                      {session.user.name}
                    </p>
                    <p className="text-[11px] text-neutral-400 truncate">
                      {session.user.email}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-neutral-300 hover:bg-white/[0.05] hover:text-white transition-colors"
                  >
                    <User className="h-4 w-4 text-neutral-400" />
                    Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Guest Auth Buttons */
            <div className="flex items-center gap-2">
              <Link
                href="/sign-in"
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="px-3 py-1.5 rounded-lg bg-[#FF6B00] text-xs font-medium text-white hover:bg-[#e56000] shadow-sm transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger Button */}
          {!isAuthPage && (
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {isMobileMenuOpen && !isAuthPage && (
        <div className="md:hidden border-t border-white/[0.07] bg-[#0a0a0a]/95 px-4 pt-3 pb-5 space-y-4">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-[#111114] py-2 pl-9 pr-3 text-sm text-neutral-100 placeholder-neutral-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </form>

          {/* Mobile Nav Links */}
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {session?.user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 hover:bg-white/[0.05] hover:text-white transition-colors"
              >
                Admin Dashboard
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

