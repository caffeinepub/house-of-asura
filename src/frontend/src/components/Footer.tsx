import { SiInstagram, SiX } from "react-icons/si";

const navLinks = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden"
      style={{
        background: "#050505",
        borderTop: "1px solid #1a1a1a",
      }}
    >
      {/* Top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #CC2200 30%, #FFD700 50%, #CC2200 70%, transparent)",
          opacity: 0.6,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Brand Name Large */}
        <div className="text-center mb-12">
          <h2
            className="font-display font-black leading-none"
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(3rem, 10vw, 8rem)",
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#f5f5f5" }}>HOUSE OF </span>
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
          <p
            className="mt-3 text-sm tracking-widest font-mono-brand"
            style={{
              color: "#555555",
              fontFamily: "Mona Sans, sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            BORN FROM MYTHOLOGY. BUILT FOR THE STREETS.
          </p>
        </div>

        {/* Badge Line */}
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          {["240 GSM", "PUFF PRINTS", "HEAVY PRINTS", "INDIAN STREETWEAR"].map(
            (badge, i) => (
              <span key={badge}>
                <span
                  className="text-xs tracking-widest font-mono-brand"
                  style={{
                    color: i % 2 === 0 ? "#FFD700" : "#CC2200",
                    fontFamily: "Mona Sans, sans-serif",
                    fontWeight: 700,
                    fontSize: "0.65rem",
                    letterSpacing: "0.18em",
                  }}
                >
                  {badge}
                </span>
                {i < 3 && (
                  <span className="mx-3" style={{ color: "#333333" }}>
                    ·
                  </span>
                )}
              </span>
            ),
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex justify-center flex-wrap gap-6 mb-10">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="nav-link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            type="button"
            aria-label="Instagram"
            className="w-10 h-10 flex items-center justify-center transition-all duration-200"
            style={{
              border: "1px solid #222222",
              color: "#666666",
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#FFD700";
              (e.currentTarget as HTMLButtonElement).style.color = "#FFD700";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#222222";
              (e.currentTarget as HTMLButtonElement).style.color = "#666666";
            }}
          >
            <SiInstagram size={16} />
          </button>
          <button
            type="button"
            aria-label="X (Twitter)"
            className="w-10 h-10 flex items-center justify-center transition-all duration-200"
            style={{
              border: "1px solid #222222",
              color: "#666666",
              background: "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#CC2200";
              (e.currentTarget as HTMLButtonElement).style.color = "#CC2200";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#222222";
              (e.currentTarget as HTMLButtonElement).style.color = "#666666";
            }}
          >
            <SiX size={16} />
          </button>
        </div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: "#111111" }} />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p
            className="font-mono-brand tracking-wider"
            style={{
              color: "#444444",
              fontFamily: "Mona Sans, sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            © {currentYear} House of Asura. All Rights Reserved.
          </p>

          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-brand transition-colors duration-200"
            style={{
              color: "#333333",
              fontFamily: "Mona Sans, sans-serif",
              letterSpacing: "0.08em",
              fontSize: "0.7rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#666666";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#333333";
            }}
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
