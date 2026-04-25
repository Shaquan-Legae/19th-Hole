/* 
  19TH HOLE NAVBAR
  Design: Transparent on hero, solid green on scroll
  Typography: Syne bold for brand name, DM Sans for nav links
  Behavior: Sticky, transforms on scroll, mobile hamburger menu
*/
import { useState, useEffect } from "react";
import { Menu, X, Flag } from "lucide-react";

const navLinks = [
  { label: "Putt-Putt", href: "#putt-putt" },
  { label: "Venues", href: "#venues" },
  { label: "Menu", href: "#menu" },
  { label: "Parties", href: "#parties" },
  { label: "Corporate", href: "#corporate" },
  { label: "Gallery", href: "#gallery" },
  { label: "Find Us", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[oklch(0.26_0.10_155)] shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-[oklch(0.62_0.18_38)] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Flag className="w-4 h-4 text-white fill-white" />
            </div>
            <span
              className="text-white font-bold text-xl tracking-tight"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              19<sup className="text-[oklch(0.62_0.18_38)] text-sm">th</sup> Hole
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white/85 hover:text-white text-sm font-medium transition-colors hover:text-[oklch(0.75_0.12_75)]"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#booking")}
              className="btn-primary text-sm py-2 px-5 ml-2"
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-30 transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[oklch(0.26_0.10_155)] shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-20 pb-8 px-6">
            <div className="flex flex-col gap-1 flex-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-white/85 hover:text-white hover:bg-white/10 text-base font-medium py-3 px-4 rounded-lg transition-all"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleNavClick("#booking")}
              className="btn-primary w-full justify-center text-base"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
