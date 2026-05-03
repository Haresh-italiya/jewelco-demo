"use client";

import { useState, useMemo, useEffect } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/app/components/product/ProductCard";
import ProductSkeleton from "@/app/components/product/ProductSkeleton";
import { Product } from "@/app/utils/types";
import Select, { Option } from "@/app/components/common/Select";
import Input from "@/app/components/common/Input";

interface ProductGridProps {
  initialProducts: Product[];
  categories: string[];
  isLoading?: boolean;
}

export default function ProductGrid({
  initialProducts,
  categories,
  isLoading = false,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<string>("default");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const categoryOptions: Option[] = useMemo(
    () => [
      { label: "All Categories", value: "All" },
      ...categories.map((cat) => ({
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        value: cat,
      })),
    ],
    [categories],
  );

  const sortOptions: Option[] = [
    { label: "Sort by: Featured", value: "default" },
    { label: "Price: Low to High", value: "asc" },
    { label: "Price: High to Low", value: "desc" },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...initialProducts];

    if (debouncedQuery) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [initialProducts, debouncedQuery, selectedCategory, sortOrder]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="h-5 w-5" />}
          className="rounded-full"
          containerClassName="md:max-w-md"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
          <Select
            options={categoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            className="w-full sm:w-48"
          />
          <Select
            options={sortOptions}
            value={sortOrder}
            onChange={setSortOrder}
            className="w-full sm:w-48"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      ) : filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-border">
          <p className="text-muted-foreground">
            No products found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
