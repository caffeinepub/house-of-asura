import { MOCK_BRAND_INFO, useBrandInfo } from "../hooks/useQueries";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function StorySection() {
  const { data: brandInfo } = useBrandInfo();
  const info = brandInfo ?? MOCK_BRAND_INFO;
  const sectionRef = useScrollReveal();

  return (
    <section
      id="story"
      className="py-24 px-6 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(100,0,0,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Section Divider Top */}
      <div className="section-divider mb-24" />

      <div className="max-w-7xl mx-auto">
        {/* Big Pull Quote */}
        <div className="text-center mb-20 reveal">
          <p
            className="font-display font-black leading-none"
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 8vw, 7rem)",
              letterSpacing: "-0.02em",
              background:
                "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF6600 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
            }}
          >
            "THE DEMON DOESN'T APOLOGIZE."
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Left */}
          <div>
            {/* Section label */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12" style={{ background: "#CC2200" }} />
              <span
                className="text-xs tracking-widest font-mono-brand"
                style={{
                  color: "#CC2200",
                  fontFamily: "Mona Sans, sans-serif",
                  fontWeight: 700,
                }}
              >
                OUR STORY
              </span>
            </div>

            <h2
              className="font-display font-black text-5xl md:text-6xl tracking-tight mb-6 reveal-left"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: "#f5f5f5",
              }}
            >
              HOUSE OF
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #FFD700, #CC2200)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ASURA
              </span>
            </h2>

            {/* Tagline */}
            <p
              className="text-lg mb-6 reveal-left"
              style={{
                color: "#FFD700",
                fontFamily: "Cabinet Grotesk, sans-serif",
                fontWeight: 700,
                letterSpacing: "0.05em",
                transitionDelay: "0.1s",
              }}
            >
              {info.tagline}
            </p>

            {/* About */}
            <p
              className="leading-relaxed mb-8 reveal-left"
              style={{
                color: "#888888",
                fontFamily: "Cabinet Grotesk, sans-serif",
                fontSize: "1rem",
                lineHeight: 1.8,
                transitionDelay: "0.2s",
              }}
            >
              {info.about}
            </p>

            {/* Features Row */}
            <div
              className="flex flex-wrap gap-3 reveal-left"
              style={{ transitionDelay: "0.3s" }}
            >
              {[
                "240 GSM FABRIC",
                "PUFF PRINTS",
                "HEAVY PRINTS",
                "INDIAN STREETS",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 font-mono-brand font-bold tracking-widest"
                  style={{
                    fontFamily: "Mona Sans, sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    border: "1px solid #222222",
                    color: "#666666",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Logo / Image Right */}
          <div className="flex flex-col items-center justify-center reveal-right">
            {/* Logo */}
            <div
              className="w-full max-w-md relative"
              style={{
                padding: "3rem",
                background: "#0d0d0d",
                border: "1px solid #1a1a1a",
              }}
            >
              {/* Glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 50%, rgba(255,215,0,0.08) 0%, transparent 70%)",
                }}
              />

              <img
                src="/assets/generated/hoa-logo-transparent.dim_600x300.png"
                alt="House of Asura Logo"
                className="w-full object-contain relative z-10"
              />
            </div>

            {/* Brand stats */}
            <div className="flex gap-8 mt-8">
              {[
                { number: "2024", label: "FOUNDED" },
                { number: "4+", label: "DROPS" },
                { number: "240", label: "GSM ALWAYS" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div
                    className="font-display font-black text-2xl"
                    style={{
                      fontFamily: "Bricolage Grotesque, sans-serif",
                      fontWeight: 900,
                      color: "#FFD700",
                    }}
                  >
                    {item.number}
                  </div>
                  <div
                    className="text-xs tracking-widest mt-1 font-mono-brand"
                    style={{
                      color: "#444444",
                      fontFamily: "Mona Sans, sans-serif",
                      fontSize: "0.55rem",
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section Divider Bottom */}
      <div className="section-divider mt-24" />
    </section>
  );
}
