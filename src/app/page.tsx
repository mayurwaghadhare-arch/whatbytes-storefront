"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Star,
  SlidersHorizontal,
  RotateCcw,
  Code2,
  Globe,
  Share2,
  User,
} from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

const CATEGORIES: Array<"All" | Product["category"]> = [
  "All",
  "Electronics",
  "Apparel",
  "Accessories",
  "Home",
];

const BRANDS = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.brand)))];
const MAX_PRICE_LIMIT = 200;

function StorefrontContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart, totalItems } = useCart();

  const searchQuery = searchParams.get("q") || "";
  const selectedCategory = searchParams.get("category") || "All";
  const selectedBrand = searchParams.get("brand") || "All";
  const maxPrice = Number(searchParams.get("price") || MAX_PRICE_LIMIT);

  const [draftQuery, setDraftQuery] = useState(searchQuery);

  useEffect(() => {
    setDraftQuery(searchQuery);
  }, [searchQuery]);

  const updateQueryParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (
        value === null ||
        value === "" ||
        value === "All" ||
        (key === "price" && Number(value) >= MAX_PRICE_LIMIT)
      ) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const queryString = params.toString();
    router.replace(queryString ? `/?${queryString}` : "/", { scroll: false });
  };

  useEffect(() => {
    if (draftQuery === searchQuery) return;

    const timer = setTimeout(() => {
      updateQueryParams({ q: draftQuery.trim() ? draftQuery : null });
    }, 150);

    return () => clearTimeout(timer);
  }, [draftQuery, searchQuery]);

  const activeFilterText = draftQuery.trim() || searchQuery.trim();

  const filteredProducts = useMemo(() => {
    const normalizedQuery = activeFilterText.toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesBrand =
        selectedBrand === "All" ||
        product.brand.toLowerCase() === selectedBrand.toLowerCase();

      const matchesPrice = product.price <= maxPrice;

      const matchesSearch =
        !normalizedQuery ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
  }, [activeFilterText, selectedCategory, selectedBrand, maxPrice]);

  const resetAllFilters = () => {
    setDraftQuery("");
    router.replace("/", { scroll: false });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setDraftQuery("")}
            className="text-xl font-bold tracking-tight text-indigo-600 shrink-0"
          >
            Whatbytes
          </Link>

          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={draftQuery}
              onChange={(e) => setDraftQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 border border-transparent rounded-lg focus:bg-white focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="-top-1 -right-1 absolute min-w-5 h-5 px-1 rounded-full bg-indigo-600 text-white text-xs font-semibold flex items-center justify-center">
                {totalItems}
              </span>
            </Link>

            <button
              type="button"
              aria-label="User profile"
              className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center border border-indigo-200"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 bg-white border border-gray-200 rounded-xl p-5 h-fit space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-gray-900">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-medium text-indigo-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Category filter */}
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">
                Category
              </h2>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {CATEGORIES.map((category) => {
                  const active =
                    selectedCategory.toLowerCase() === category.toLowerCase();
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => updateQueryParams({ category })}
                      className={`px-3 py-1.5 rounded-lg text-sm text-left transition cursor-pointer ${
                        active
                          ? "bg-indigo-600 text-white font-medium"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price range slider */}
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label
                  htmlFor="price-range"
                  className="font-semibold text-gray-800"
                >
                  Max Price
                </label>
                <span className="font-medium text-indigo-600">
                  ${maxPrice}
                </span>
              </div>
              <input
                id="price-range"
                type="range"
                min={10}
                max={MAX_PRICE_LIMIT}
                step={5}
                value={maxPrice}
                onChange={(e) => updateQueryParams({ price: e.target.value })}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>$10</span>
                <span>${MAX_PRICE_LIMIT}</span>
              </div>
            </div>

            {/* Brand filter */}
            <div>
              <label
                htmlFor="brand-filter"
                className="block text-sm font-semibold text-gray-800 mb-2"
              >
                Brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => updateQueryParams({ brand: e.target.value })}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none"
              >
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <h1 className="text-xl font-bold text-gray-900">
                Products{" "}
                <span className="text-sm font-normal text-gray-500">
                  ({filteredProducts.length})
                </span>
              </h1>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center space-y-3">
                <p className="text-base font-semibold text-gray-800">
                  No products found
                </p>
                <p className="text-sm text-gray-500">
                  Try adjusting your search term, category, or price range.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition"
                  >
                    <div>
                      <Link href={`/product/${product.id}`} className="block">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-48 object-cover bg-gray-100"
                        />
                      </Link>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                            {product.category}
                          </span>
                          <div className="flex items-center gap-1 text-xs font-medium text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{product.rating.toFixed(1)}</span>
                          </div>
                        </div>

                        <Link href={`/product/${product.id}`} className="block">
                          <h2 className="font-semibold text-gray-900 hover:text-indigo-600 transition line-clamp-1">
                            {product.title}
                          </h2>
                        </Link>

                        <p className="text-base font-bold text-gray-900">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-1">
                      <button
                        type="button"
                        onClick={() => addToCart(product, 1)}
                        className="w-full py-2 px-4 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-indigo-600 transition cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Whatbytes Store. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-gray-900 transition"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-gray-900 transition"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="hover:text-gray-900 transition"
            >
              <Share2 className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-gray-600">
          Loading products...
        </div>
      }
    >
      <StorefrontContent />
    </Suspense>
  );
}