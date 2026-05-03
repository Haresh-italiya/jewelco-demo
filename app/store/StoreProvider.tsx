"use client";

import { Provider } from "react-redux";
import { store } from "@/app/store/index";
import { useEffect } from "react";
import { setCart } from "@/app/store/slices/cartSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        store.dispatch(setCart(JSON.parse(savedCart)));
      } catch (error) {
        console.error("Failed to parse cart from local storage", error);
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
