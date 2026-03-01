import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Product } from "../backend.d";

interface ProductGalleryModalProps {
  product: Product;
  onClose: () => void;
}

function getCategoryLabel(cat: string): string {
  if (cat === "puffPrint") return "PUFF PRINT";
  if (cat === "heavyPrint") return "HEAVY PRINT";
  if (cat === "limitedEdition") return "LIMITED EDITION";
  return String(cat).toUpperCase();
}

export default function ProductGalleryModal({
  product,
  onClose,
}: ProductGalleryModalProps) {
  // Build the full image list with stable slot labels
  const SLOT_LABELS = ["front", "view1", "view2", "view3", "view4"] as const;
  type SlotLabel = (typeof SLOT_LABELS)[number];

  const rawUrls: string[] = [
    product.imageUrl,
    ...(product.additionalImages ?? []).slice(0, 4),
  ];
  while (rawUrls.length < 5) rawUrls.push("");

  const allSlots: { slotKey: SlotLabel; url: string; index: number }[] =
    SLOT_LABELS.map((slotKey, index) => ({
      slotKey,
      url: rawUrls[index],
      index,
    }));

  // Only navigate among slots that have real images
  const validIndices = allSlots
    .filter(({ url }) => url !== "")
    .map(({ index }) => index);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isEntering, setIsEntering] = useState(false);

  // Entrance animation trigger
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsEntering(true));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const goNext = useCallback(() => {
    const currentPos = validIndices.indexOf(activeIndex);
    if (currentPos < validIndices.length - 1) {
      setActiveIndex(validIndices[currentPos + 1]);
    }
  }, [activeIndex, validIndices]);

  const goPrev = useCallback(() => {
    const currentPos = validIndices.indexOf(activeIndex);
    if (currentPos > 0) {
      setActiveIndex(validIndices[currentPos - 1]);
    }
  }, [activeIndex, validIndices]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, goNext, goPrev]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const currentPos = validIndices.indexOf(activeIndex);
  const canGoPrev = currentPos > 0;
  const canGoNext = currentPos < validIndices.length - 1;

  const activeImageUrl = allSlots[activeIndex]?.url ?? "";

  return (
    /* Overlay */
    <dialog
      open
      className="fixed inset-0 flex items-center justify-center p-4 m-0 w-full h-full max-w-none max-h-none"
      style={{
        zIndex: 9000,
        backgroundColor: "rgba(8, 8, 8, 0.96)",
        backdropFilter: "blur(4px)",
        opacity: isEntering ? 1 : 0,
        transition: "opacity 0.25s ease",
        border: "none",
      }}
      aria-label={`${product.name} gallery`}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      {/* Modal Panel */}
      <div
        className="relative w-full flex flex-col"
        style={{
          maxWidth: "900px",
          background: "#111111",
          border: "1px solid #CC2200",
          boxShadow:
            "0 0 60px rgba(204, 34, 0, 0.15), 0 40px 80px rgba(0, 0, 0, 0.8)",
          transform: isEntering
            ? "scale(1) translateY(0)"
            : "scale(0.94) translateY(20px)",
          transition:
            "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
          maxHeight: "92vh",
          overflowY: "auto",
          overscrollBehavior: "contain",
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {/* Red top accent line */}
        <div
          style={{
            height: "2px",
            background:
              "linear-gradient(90deg, #CC2200 0%, #FFD700 50%, #CC2200 100%)",
          }}
        />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute top-3 right-3 flex items-center justify-center transition-all duration-200"
          style={{
            width: "36px",
            height: "36px",
            background: "rgba(204, 34, 0, 0.1)",
            border: "1px solid #CC2200",
            color: "#CC2200",
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#CC2200";
            (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background =
              "rgba(204, 34, 0, 0.1)";
            (e.currentTarget as HTMLButtonElement).style.color = "#CC2200";
          }}
        >
          <X size={16} />
        </button>

        {/* Main image viewer */}
        <div
          className="relative flex items-center justify-center"
          style={{
            background: "#0d0d0d",
            minHeight: "380px",
            maxHeight: "55vh",
          }}
        >
          {/* Prev Arrow */}
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Previous image"
            className="absolute left-3 flex items-center justify-center transition-all duration-200"
            style={{
              width: "42px",
              height: "42px",
              background: canGoPrev
                ? "rgba(17, 17, 17, 0.9)"
                : "rgba(17, 17, 17, 0.3)",
              border: `1px solid ${canGoPrev ? "#CC2200" : "#2a2a2a"}`,
              color: canGoPrev ? "#CC2200" : "#444444",
              zIndex: 5,
              cursor: canGoPrev ? "pointer" : "not-allowed",
            }}
            onMouseEnter={(e) => {
              if (!canGoPrev) return;
              (e.currentTarget as HTMLButtonElement).style.background =
                "#CC2200";
              (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(17, 17, 17, 0.9)";
              (e.currentTarget as HTMLButtonElement).style.color = canGoPrev
                ? "#CC2200"
                : "#444444";
            }}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Main Image */}
          {activeImageUrl ? (
            <img
              key={activeIndex}
              src={activeImageUrl}
              alt={`${product.name} view ${activeIndex + 1}`}
              className="object-contain"
              style={{
                maxWidth: "100%",
                maxHeight: "55vh",
                width: "auto",
                height: "auto",
                display: "block",
              }}
            />
          ) : (
            <div
              className="flex flex-col items-center justify-center gap-3"
              style={{
                width: "300px",
                height: "340px",
                border: "2px dashed #333333",
                background: "#1a1a1a",
                color: "#555555",
              }}
            >
              <Camera size={36} style={{ opacity: 0.4 }} />
              <span
                style={{
                  fontFamily: "Mona Sans, sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                No image
              </span>
            </div>
          )}

          {/* Next Arrow */}
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label="Next image"
            className="absolute right-3 flex items-center justify-center transition-all duration-200"
            style={{
              width: "42px",
              height: "42px",
              background: canGoNext
                ? "rgba(17, 17, 17, 0.9)"
                : "rgba(17, 17, 17, 0.3)",
              border: `1px solid ${canGoNext ? "#CC2200" : "#2a2a2a"}`,
              color: canGoNext ? "#CC2200" : "#444444",
              zIndex: 5,
              cursor: canGoNext ? "pointer" : "not-allowed",
            }}
            onMouseEnter={(e) => {
              if (!canGoNext) return;
              (e.currentTarget as HTMLButtonElement).style.background =
                "#CC2200";
              (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(17, 17, 17, 0.9)";
              (e.currentTarget as HTMLButtonElement).style.color = canGoNext
                ? "#CC2200"
                : "#444444";
            }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Image counter */}
          <div
            className="absolute bottom-3 right-4"
            style={{
              fontFamily: "Mona Sans, sans-serif",
              fontSize: "0.6rem",
              letterSpacing: "0.12em",
              color: "#555555",
            }}
          >
            {validIndices.indexOf(activeIndex) + 1} / {validIndices.length}
          </div>
        </div>

        {/* Thumbnail strip */}
        <div
          className="flex gap-2 p-4"
          style={{ background: "#0a0a0a", borderTop: "1px solid #1a1a1a" }}
        >
          {allSlots.map(({ slotKey, url, index }) => {
            const isActive = index === activeIndex;
            const isEmpty = url === "";

            return (
              <button
                key={slotKey}
                type="button"
                aria-label={
                  isEmpty
                    ? `Image slot ${index + 1} — empty`
                    : `View image ${index + 1}`
                }
                onClick={() => {
                  if (!isEmpty) setActiveIndex(index);
                }}
                disabled={isEmpty}
                className="relative flex-shrink-0 overflow-hidden transition-all duration-200"
                style={{
                  width: "80px",
                  height: "90px",
                  border: isActive ? "2px solid #CC2200" : "1px solid #2a2a2a",
                  background: isEmpty ? "#1a1a1a" : "#0d0d0d",
                  cursor: isEmpty ? "default" : "pointer",
                  outline: "none",
                  boxShadow: isActive
                    ? "0 0 12px rgba(204, 34, 0, 0.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isEmpty && !isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "rgba(204, 34, 0, 0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#2a2a2a";
                  }
                }}
              >
                {isEmpty ? (
                  /* Empty placeholder slot */
                  <div
                    className="flex flex-col items-center justify-center h-full gap-1"
                    style={{
                      border: "1px dashed #333333",
                      margin: "4px",
                      color: "#444444",
                    }}
                  >
                    <Camera size={14} style={{ opacity: 0.5 }} />
                    <span
                      style={{
                        fontFamily: "Mona Sans, sans-serif",
                        fontSize: "0.45rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                      }}
                    >
                      No image
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={url}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                      style={{
                        opacity: isActive ? 1 : 0.6,
                        transition: "opacity 0.2s",
                      }}
                    />
                    {/* Slot number badge */}
                    <div
                      className="absolute bottom-0 left-0 right-0 flex items-center justify-center"
                      style={{
                        background: "rgba(0,0,0,0.7)",
                        height: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Mona Sans, sans-serif",
                          fontSize: "0.45rem",
                          letterSpacing: "0.1em",
                          color: isActive ? "#FFD700" : "#666666",
                        }}
                      >
                        {index === 0 ? "FRONT" : `VIEW ${index}`}
                      </span>
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Product info bar */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{
            background: "#111111",
            borderTop: "1px solid #1a1a1a",
          }}
        >
          <div className="flex flex-col gap-0.5">
            <h2
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                fontWeight: 900,
                fontSize: "1.25rem",
                letterSpacing: "0.06em",
                color: "#f5f5f5",
              }}
            >
              {product.name}
            </h2>
            <span
              style={{
                fontFamily: "Mona Sans, sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                color: "#555555",
                textTransform: "uppercase",
              }}
            >
              {getCategoryLabel(String(product.category))} &bull; 240 GSM
            </span>
          </div>

          <span
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: 900,
              fontSize: "1.5rem",
              background: "linear-gradient(135deg, #FFD700, #FFA500)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </dialog>
  );
}
