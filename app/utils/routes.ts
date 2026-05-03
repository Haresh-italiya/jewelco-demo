export const ROUTES = {
  HOME: "/",
  CART: "/cart",
  CHECKOUT: "/checkout",
  PRODUCT: (id: string | number) => `/product/${id}`,
} as const;
