import { useRef, useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { Category } from "../backend.d";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

function getCategoryLabel(cat: Category | string): string {
  if (cat === Category.puffPrint || cat === "puffPrint") return "PUFF PRINT";
  if (cat === Category.heavyPrint || cat === "heavyPrint") return "HEAVY PRINT";
  if (cat === Category.limitedEdition || cat === "limitedEdition")
    return "LIMITED";
  return String(cat).toUpperCase();
}

function getCategoryColor(cat: Category | string): string {
  if (cat === Category.puffPrint || cat === "puffPrint") return "#FFD700";
  if (cat === Category.heavyPrint || cat === "heavyPrint") return "#CC2200";
  return "#FF6600";
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setTilt({ x: y * 10, y: x * -10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast("Coming Soon", {
      description: `${product.name} will be available very soon. Stay tuned.`,
      style: {
        background: "#111111",
        border: "1px solid #CC2200",
        color: "#f5f5f5",
      },
    });
  };

  const catLabel = getCategoryLabel(product.category);
  const catColor = getCategoryColor(product.category);

  return (
    <div
      ref={cardRef}
      className="product-card cursor-pointer"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${hovered ? "10px" : "0"})`,
        boxShadow: hovered
          ? `0 25px 60px rgba(0,0,0,0.8), 0 0 30px ${catColor}22, inset 0 0 0 1px ${catColor}44`
          : "0 8px 30px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.04)",
        background: "#111111",
        transition: "transform 0.15s ease, box-shadow 0.2s ease",
      }}
    >
      {/* Product Image */}
      <div
        className="relative overflow-hidden"
        style={{ paddingBottom: "73.3%", background: "#0d0d0d" }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
          style={{
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
          loading="lazy"
        />

        {/* Category Badge */}
        <div
          className="absolute top-3 left-3 px-2 py-1"
          style={{
            background: "rgba(8,8,8,0.9)",
            border: `1px solid ${catColor}`,
          }}
        >
          <span
            className="text-xs font-mono-brand font-bold tracking-widest"
            style={{
              color: catColor,
              fontFamily: "Mona Sans, sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
            }}
          >
            {catLabel}
          </span>
        </div>

        {/* GSM Badge */}
        <div
          className="absolute top-3 right-3 px-2 py-1"
          style={{
            background: "rgba(8,8,8,0.9)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span
            className="text-xs font-mono-brand font-bold tracking-widest"
            style={{
              color: "#888888",
              fontFamily: "Mona Sans, sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.12em",
            }}
          >
            240 GSM
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Product Name */}
        <h3
          className="font-display font-black tracking-wider mb-1"
          style={{
            fontFamily: "Bricolage Grotesque, sans-serif",
            fontWeight: 900,
            fontSize: "1.05rem",
            letterSpacing: "0.08em",
            color: "#f5f5f5",
          }}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          className="text-xs mb-3 line-clamp-2"
          style={{
            color: "#666666",
            fontFamily: "Cabinet Grotesk, sans-serif",
            lineHeight: 1.5,
          }}
        >
          {product.description}
        </p>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.sizes.slice(0, 5).map((size) => (
            <span
              key={size}
              className="text-xs px-1.5 py-0.5"
              style={{
                border: "1px solid #2a2a2a",
                color: "#666666",
                fontFamily: "Mona Sans, sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
              }}
            >
              {size}
            </span>
          ))}
        </div>

        {/* Price + CTA Row */}
        <div className="flex items-center justify-between">
          <span
            className="font-display font-black text-xl"
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: 900,
              background: "linear-gradient(135deg, #FFD700, #FFA500)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className="text-xs font-mono-brand font-bold tracking-widest px-3 py-2 transition-all duration-200"
            style={{
              fontFamily: "Mona Sans, sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              border: "1px solid #CC2200",
              color: hovered ? "#ffffff" : "#CC2200",
              background: hovered ? "#CC2200" : "transparent",
            }}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
