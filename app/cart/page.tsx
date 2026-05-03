"use client";

import { useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/app/store/hooks";
import { removeFromCart, updateQuantity } from "@/app/store/slices/cartSlice";
import Button from "@/app/components/common/Button";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/app/utils/routes";

export default function CartPage() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleRemove = useCallback(
    (id: number) => {
      dispatch(removeFromCart(id));
    },
    [dispatch],
  );

  const handleUpdateQuantity = useCallback(
    (id: number, quantity: number) => {
      dispatch(updateQuantity({ id, quantity }));
    },
    [dispatch],
  );

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="mb-6 rounded-full bg-muted p-6">
          <Trash2 className="h-12 w-12 text-muted-foreground/50" />
        </div>
        <h1 className="mb-4 text-3xl font-bold text-foreground">
          Your cart is empty
        </h1>
        <p className="mb-8 text-muted-foreground">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Button
          onClick={() => router.push(ROUTES.HOME)}
          variant="outline"
          size="md"
        >
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <h1 className="mb-8 text-3xl font-bold text-foreground">Shopping Cart</h1>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <ul className="divide-y divide-border border-t border-border">
            {cartItems.map((item) => (
              <li key={item.id} className="flex py-6 sm:py-8">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border border-border bg-white p-2 sm:h-32 sm:w-32">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                  <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-sm">
                          <Link
                            href={ROUTES.PRODUCT(item.id)}
                            className="font-medium text-foreground hover:opacity-80"
                          >
                            {item.title}
                          </Link>
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground capitalize">
                        {item.category}
                      </p>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-4 sm:mt-0 sm:pr-9">
                      <div className="flex items-center rounded-lg border border-border w-fit">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-50"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-2 text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="absolute right-0 top-0">
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          className="-m-2 inline-flex p-2 text-muted-foreground hover:text-red-500 transition-colors"
                        >
                          <span className="sr-only">Remove</span>
                          <Trash2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-muted p-6 lg:w-96 lg:shrink-0 h-fit sticky top-24">
          <h2 className="text-lg font-medium text-foreground mb-4">
            Order Summary
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-t border-border pt-4">
              <dt className="text-base font-medium text-foreground">
                Subtotal
              </dt>
              <dd className="text-base font-medium text-foreground">
                ${subtotal.toFixed(2)}
              </dd>
            </div>
            <p className="text-sm text-muted-foreground">
              Shipping and taxes calculated at checkout.
            </p>
          </div>

          <div className="mt-6">
            <Button
              onClick={() => router.push(ROUTES.CHECKOUT)}
              variant="outline"
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
