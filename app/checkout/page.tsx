"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import toast from "react-hot-toast";
import { clearCart } from "@/app/store/slices/cartSlice";
import Button from "@/app/components/common/Button";
import { CheckCircle2, Package } from "lucide-react";
import Input from "@/app/components/common/Input";
import Image from "next/image";
import { ROUTES } from "@/app/utils/routes";

const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name is too short"),
  lastName: z.string().min(2, "Last name is too short"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  address: z.string().min(5, "Address is too short"),
  city: z.string().min(2, "City is too short"),
  postalCode: z.string().min(5, "Invalid postal code"),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  const shipping = subtotal > 0 ? 15.0 : 0;
  const total = subtotal + shipping;

  const onSubmit = (data: CheckoutFormData) => {
    setIsSubmitting(true);
    console.log("Form data:", data);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      dispatch(clearCart());
      toast.success("Order placed successfully!");
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <CheckCircle2 className="h-24 w-24 text-green-500 mb-6" />
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Order Confirmed!
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          Thank you for your purchase. We have received your order and will
          begin processing it right away.
        </p>
        <Button
          onClick={() => router.push(ROUTES.HOME)}
          variant="outline"
          size="md"
        >
          Continue Shopping
        </Button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <Package className="h-24 w-24 text-muted-foreground/30 mb-6" />
        <h1 className="text-3xl font-bold text-foreground mb-4">
          No items to checkout
        </h1>
        <p className="text-muted-foreground mb-8">
          Please add items to your cart before proceeding to checkout.
        </p>
        <Button
          onClick={() => router.push(ROUTES.HOME)}
          variant="outline"
          size="md"
        >
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[70vh]">
      <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

      <div className="flex flex-col gap-12 lg:flex-row">
        <div className="flex-1">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  error={errors.firstName?.message}
                  {...register("firstName")}
                />
                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  error={errors.lastName?.message}
                  {...register("lastName")}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="email@example.com"
                  containerClassName="sm:col-span-2"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(+1) 234-567-890"
                  containerClassName="sm:col-span-2"
                  error={errors.phone?.message}
                  {...register("phone")}
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Street Address"
                  placeholder="123 Main St"
                  containerClassName="sm:col-span-2"
                  error={errors.address?.message}
                  {...register("address")}
                />
                <Input
                  label="City"
                  placeholder="New York"
                  error={errors.city?.message}
                  {...register("city")}
                />
                <Input
                  label="Postal Code"
                  placeholder="10001"
                  error={errors.postalCode?.message}
                  {...register("postalCode")}
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="outline"
              isLoading={isSubmitting}
              className="w-full"
              size="lg"
            >
              Place Order
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="rounded-2xl border border-border bg-muted p-6 lg:w-[400px] lg:shrink-0 h-fit sticky top-24">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Order Summary
          </h2>

          <div className="mb-6 space-y-4 max-h-[40vh] overflow-y-auto pr-2 pt-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="relative h-16 w-16 shrink-0 rounded-md border border-border bg-white p-1">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-1"
                  />
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-500 text-xs font-bold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <h4 className="text-sm font-medium text-foreground line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex justify-between text-sm text-muted-foreground">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <p>Shipping</p>
              <p>${shipping.toFixed(2)}</p>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <p className="text-base font-bold text-foreground">Total</p>
              <p className="text-base font-bold text-foreground">
                ${total.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
