import { ChevronDown } from "lucide-react";
import { Suspense, lazy, useCallback, useRef, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.height / 2) / rect.height;
    setMousePos({ x, y });
  }, []);

  const handleExplore = () => {
    const el = document.querySelector("#collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollDown = () => {
    const el = document.querySelector("#collection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
      onMouseMove={handleMouseMove}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(/assets/generated/hoa-hero-bg.dim_1600x900.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Dark Overlay — multi-layer for depth */}
      <div
        className="absolute inset-0 z-1"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,8,0.7) 0%, rgba(8,8,8,0.5) 40%, rgba(8,8,8,0.85) 100%)",
        }}
      />

      {/* Red vignette at sides */}
      <div
        className="absolute inset-0 z-2"
        style={{
          background:
            "radial-gradient(ellipse at 10% 50%, rgba(139,0,0,0.3) 0%, transparent 60%), radial-gradient(ellipse at 90% 50%, rgba(100,0,0,0.2) 0%, transparent 60%)",
        }}
      />

      {/* 3D Canvas */}
      <Suspense fallback={null}>
        <HeroScene mouseX={mousePos.x} mouseY={mousePos.y} />
      </Suspense>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Pre-headline badge */}
        <div
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 reveal revealed"
          style={{
            border: "1px solid rgba(204, 34, 0, 0.5)",
            background: "rgba(204, 34, 0, 0.08)",
          }}
        >
          <span
            className="text-xs tracking-widest font-mono-brand"
            style={{
              color: "#CC2200",
              fontFamily: "Mona Sans, sans-serif",
              fontWeight: 700,
            }}
          >
            ◈ 240 GSM · PUFF PRINTS · HEAVY HITS
          </span>
        </div>

        {/* Main Headline */}
        <h1
          className="font-display font-black leading-none mb-6"
          style={{
            fontFamily: "Bricolage Grotesque, sans-serif",
            fontWeight: 900,
          }}
        >
          <span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight"
            style={{ color: "#f5f5f5", letterSpacing: "-0.02em" }}
          >
            WEAR THE
          </span>
          <span
            className="block text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] tracking-tight text-glow-yellow"
            style={{
              letterSpacing: "-0.02em",
              background: "linear-gradient(135deg, #FFD700 20%, #FFA500 70%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            DEMON'S
          </span>
          <span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight"
            style={{
              letterSpacing: "-0.02em",
              background:
                "linear-gradient(135deg, #CC2200 0%, #FF3300 50%, #8B0000 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            FURY
          </span>
        </h1>

        {/* Sub-headline */}
        <p
          className="text-sm md:text-base tracking-widest mb-10 font-mono-brand"
          style={{
            color: "#888888",
            fontFamily: "Mona Sans, sans-serif",
            fontWeight: 600,
            letterSpacing: "0.25em",
          }}
        >
          240 GSM &nbsp;·&nbsp; PUFF PRINTS &nbsp;·&nbsp; HEAVY HITS
        </p>

        {/* CTA */}
        <button type="button" onClick={handleExplore} className="btn-fire">
          <span>EXPLORE THE DROP</span>
        </button>
      </div>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-float"
        aria-label="Scroll down"
      >
        <span
          className="text-xs tracking-widest font-mono-brand"
          style={{ color: "#555555", fontFamily: "Mona Sans, sans-serif" }}
        >
          SCROLL
        </span>
        <ChevronDown size={16} color="#CC2200" strokeWidth={1.5} />
      </button>
    </section>
  );
}
