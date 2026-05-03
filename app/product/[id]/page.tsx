import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { productsApi } from "@/app/config/apiCall";
import ProductActions from "@/app/components/product/ProductActions";
import { ROUTES } from "@/app/utils/routes";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const product = await productsApi.fetchProductById(resolvedParams.id);
    return {
      title: `${product.title} | JewelCo`,
      description: product.description,
      openGraph: {
        images: [product.image],
      },
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    return {
      title: "Product Not Found | JewelCo",
    };
  }
}

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  let product;
  try {
    product = await productsApi.fetchProductById(resolvedParams.id);
  } catch (error) {
    console.error("Error fetching product:", error);
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href={ROUTES.HOME}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-24">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white p-8 border border-border">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8"
            priority
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-sm font-medium text-foreground">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span>{product.rating.rate}</span>
              <span className="text-muted-foreground">
                ({product.rating.count} reviews)
              </span>
            </div>
          </div>

          <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {product.title}
          </h1>

          <div className="mb-6 text-3xl font-extrabold text-foreground">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <ProductActions product={product} />
        </div>
      </div>
    </div>
  );
}
