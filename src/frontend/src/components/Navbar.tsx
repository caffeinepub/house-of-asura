import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: scrolled ? "blur(16px)" : "none",
          backgroundColor: scrolled ? "rgba(8, 8, 8, 0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(204, 34, 0, 0.2)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand Name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-baseline gap-1.5 group"
          >
            <span
              className="font-display font-black tracking-widest text-sm md:text-base leading-none"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                fontWeight: 900,
                letterSpacing: "0.18em",
                color: "#f5f5f5",
              }}
            >
              HOUSE OF
            </span>
            <span
              className="font-display font-black tracking-widest text-sm md:text-base leading-none text-gradient-fire"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                fontWeight: 900,
                letterSpacing: "0.18em",
              }}
            >
              ASURA
            </span>
          </button>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={20} color="#FFD700" />
            ) : (
              <Menu size={20} color="#f5f5f5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          backgroundColor: "rgba(8,8,8,0.97)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="font-display font-black tracking-widest text-3xl transition-colors"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                fontWeight: 900,
                letterSpacing: "0.2em",
                color: i % 2 === 0 ? "#f5f5f5" : "#FFD700",
                transitionDelay: `${i * 0.05}s`,
              }}
            >
              {link.label.toUpperCase()}
            </button>
          ))}

          {/* Close button */}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="mt-6 text-xs tracking-widest font-mono-brand"
            style={{ color: "#888888" }}
          >
            × CLOSE
          </button>
        </div>
      </div>
    </>
  );
}
