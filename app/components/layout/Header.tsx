"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useAppSelector } from "@/app/store/hooks";
import { useMemo } from "react";
import { ROUTES } from "@/app/utils/routes";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const cartItems = useAppSelector((state) => state.cart.items);

  const totalItems = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <span className="text-xl font-bold text-foreground">JewelCo</span>
        </Link>

        <nav className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={ROUTES.CART}
            className="relative p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart className="w-6 h-6 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-600 rounded-full ring-2 ring-background">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
