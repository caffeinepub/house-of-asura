import { useState } from "react";
import type { Product } from "../backend.d";
import { Category } from "../backend.d";
import { useAllProducts, useProductsByCategory } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProductCard from "./ProductCard";
import ProductGalleryModal from "./ProductGalleryModal";

type FilterTab = "all" | Category;

const FILTER_TABS: { label: string; value: FilterTab }[] = [
  { label: "ALL", value: "all" },
  { label: "PUFF PRINT", value: Category.puffPrint },
  { label: "HEAVY PRINT", value: Category.heavyPrint },
  { label: "LIMITED EDITION", value: Category.limitedEdition },
];

function ProductGrid({
  filter,
  onProductClick,
}: {
  filter: FilterTab;
  onProductClick: (product: Product) => void;
}) {
  const allQuery = useAllProducts();
  const categoryQuery = useProductsByCategory(
    filter === "all" ? "all" : filter,
  );

  const query = filter === "all" ? allQuery : categoryQuery;
  const products = query.data ?? [];
  const isLoading = query.isLoading;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {["sk1", "sk2", "sk3", "sk4"].map((skId) => (
          <div
            key={skId}
            className="animate-pulse"
            style={{ background: "#111111", height: "460px" }}
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p
          className="font-display font-black tracking-widest text-2xl"
          style={{
            color: "#333333",
            fontFamily: "Bricolage Grotesque, sans-serif",
          }}
        >
          NO DROPS IN THIS CATEGORY YET
        </p>
        <p className="mt-2 text-sm" style={{ color: "#444444" }}>
          Check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {products.map((product, i) => (
        <div
          key={String(product.id)}
          className="reveal"
          style={{ transitionDelay: `${i * 0.1}s` }}
          ref={(el) => {
            if (el) {
              setTimeout(() => el.classList.add("revealed"), 100 + i * 100);
            }
          }}
        >
          <ProductCard
            product={product}
            onClick={() => onProductClick(product)}
          />
        </div>
      ))}
    </div>
  );
}

export default function CollectionSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const sectionRef = useScrollReveal();

  return (
    <section id="collection" className="py-24 px-6" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-12" style={{ background: "#CC2200" }} />
            <span
              className="text-xs tracking-widest font-mono-brand"
              style={{
                color: "#CC2200",
                fontFamily: "Mona Sans, sans-serif",
                fontWeight: 700,
              }}
            >
              NEW ARRIVALS
            </span>
          </div>

          <h2
            className="font-display font-black text-5xl md:text-7xl tracking-tight reveal"
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "#f5f5f5",
            }}
          >
            THE DROP
          </h2>

          <div
            className="mt-1 h-0.5 w-24"
            style={{
              background: "linear-gradient(90deg, #CC2200, transparent)",
            }}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={`filter-tab ${activeFilter === tab.value ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <ProductGrid
          filter={activeFilter}
          onProductClick={(product) => setSelectedProduct(product)}
        />
      </div>

      {/* Gallery Modal */}
      {selectedProduct !== null && (
        <ProductGalleryModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
