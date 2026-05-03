"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, CreditCard } from "lucide-react";
import { useAppDispatch } from "@/app/store/hooks";
import { addToCart } from "@/app/store/slices/cartSlice";
import { Product } from "@/app/utils/types";
import toast from "react-hot-toast";
import { ROUTES } from "@/app/utils/routes";

import Button from "@/app/components/common/Button";

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleAddToCart = useCallback(() => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart!`);
  }, [dispatch, product]);

  const handleBuyNow = useCallback(() => {
    dispatch(addToCart(product));
    toast.success("Proceeding to checkout...");
    router.push(ROUTES.CHECKOUT);
  }, [dispatch, product, router]);

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
      <Button
        variant="outline"
        size="lg"
        onClick={handleAddToCart}
        className="flex-1"
        leftIcon={<ShoppingCart className="h-5 w-5" />}
      >
        Add to Cart
      </Button>
      <Button
        variant="outline"
        size="lg"
        onClick={handleBuyNow}
        className="flex-1"
        leftIcon={<CreditCard className="h-5 w-5" />}
      >
        Buy Now
      </Button>
    </div>
  );
}
