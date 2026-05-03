import ProductGrid from "@/app/components/product/ProductGrid";
import { productsApi } from "@/app/config/apiCall";

export default async function Home() {
  let initialProducts;
  let categories;
  let error = false;

  try {
    const [fetchedProducts, fetchedCategories] = await Promise.all([
      productsApi.fetchProducts(),
      productsApi.fetchCategories(),
    ]);
    initialProducts = fetchedProducts;
    categories = fetchedCategories;
  } catch (e) {
    console.error("Error fetching products:", e);
    error = true;
  }

  if (error || !initialProducts || !categories) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Something went wrong
          </h2>
          <p className="text-muted-foreground">
            Failed to load products. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Discover Quality Products
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore our curated collection of premium items. Find exactly what
            you are looking for with our advanced search and filtering.
          </p>
        </div>
      </section>
      <ProductGrid initialProducts={initialProducts} categories={categories} />
    </div>
  );
}
