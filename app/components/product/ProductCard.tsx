import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Product } from "@/app/utils/types";
import { ROUTES } from "@/app/utils/routes";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={ROUTES.PRODUCT(product.id)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-white p-6">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-sm font-medium text-foreground">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {product.rating.rate}
          </div>
        </div>
        <h3 className="mb-2 text-base font-semibold text-foreground line-clamp-2">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 cursor-pointer">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
}
