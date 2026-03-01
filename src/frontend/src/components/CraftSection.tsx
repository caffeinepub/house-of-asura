import { useScrollReveal } from "../hooks/useScrollReveal";

const craftFeatures = [
  {
    symbol: "◈",
    symbolColor: "#FFD700",
    title: "240 GSM FABRIC",
    description:
      "Heavy-weight cotton that holds structure, drapes bold. Not your average mall tee — this is armour.",
    delay: "0s",
  },
  {
    symbol: "⬡",
    symbolColor: "#CC2200",
    title: "PUFF PRINTS",
    description:
      "3D raised ink that you can feel. Texture you can see from across the room. Bold is an understatement.",
    delay: "0.15s",
  },
  {
    symbol: "▲",
    symbolColor: "#FF6600",
    title: "HEAVY PRINTS",
    description:
      "Oversized graphics with full-chest coverage. Maximum impact, zero compromise. Stories you wear.",
    delay: "0.3s",
  },
];

export default function CraftSection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      id="craft"
      className="py-24 px-6 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background glow effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 50%, rgba(139,0,0,0.12) 0%, transparent 50%), radial-gradient(ellipse at 100% 50%, rgba(255,215,0,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-12" style={{ background: "#FFD700" }} />
            <span
              className="text-xs tracking-widest font-mono-brand"
              style={{
                color: "#FFD700",
                fontFamily: "Mona Sans, sans-serif",
                fontWeight: 700,
              }}
            >
              OUR OBSESSION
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
            THE CRAFT
          </h2>

          <div
            className="mt-1 h-0.5 w-24"
            style={{
              background: "linear-gradient(90deg, #FFD700, transparent)",
            }}
          />
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {craftFeatures.map((feature) => (
            <div
              key={feature.title}
              className="craft-card reveal"
              style={{ transitionDelay: feature.delay }}
            >
              {/* Icon Symbol */}
              <div
                className="text-5xl mb-6 leading-none"
                style={{ color: feature.symbolColor }}
              >
                {feature.symbol}
              </div>

              {/* Title */}
              <h3
                className="font-display font-black tracking-wider mb-4"
                style={{
                  fontFamily: "Bricolage Grotesque, sans-serif",
                  fontWeight: 900,
                  fontSize: "1.3rem",
                  letterSpacing: "0.08em",
                  color: "#f5f5f5",
                }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className="leading-relaxed"
                style={{
                  color: "#777777",
                  fontFamily: "Cabinet Grotesk, sans-serif",
                  fontSize: "0.95rem",
                }}
              >
                {feature.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="mt-6 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{
                  background: `linear-gradient(90deg, ${feature.symbolColor}, transparent)`,
                  width: "40px",
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom Stats Row */}
        <div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px reveal"
          style={{ background: "#1a1a1a" }}
        >
          {[
            { value: "240", unit: "GSM", label: "Fabric Weight" },
            { value: "3D", unit: "", label: "Puff Print Texture" },
            { value: "100", unit: "%", label: "Pure Cotton" },
            { value: "∞", unit: "", label: "Washes Strong" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{ background: "#0d0d0d" }}
            >
              <div
                className="font-display font-black text-4xl md:text-5xl leading-none"
                style={{
                  fontFamily: "Bricolage Grotesque, sans-serif",
                  fontWeight: 900,
                  background: "linear-gradient(135deg, #FFD700, #FFA500)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
                <span className="text-2xl">{stat.unit}</span>
              </div>
              <div
                className="text-xs tracking-widest mt-2 font-mono-brand"
                style={{
                  color: "#555555",
                  fontFamily: "Mona Sans, sans-serif",
                }}
              >
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
