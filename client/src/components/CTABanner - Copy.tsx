/*
  19TH HOLE — CTA BANNER
  Design: Full-bleed coral-orange section with bold headline and two CTAs
  Placed between testimonials and location sections
*/
import { ArrowRight, Phone } from "lucide-react";

export default function CTABanner() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: "oklch(0.62 0.18 38)" }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5" />

      <div className="container relative z-10 text-center">
        <div
          className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          Ready to Play?
        </div>
        <h2
          className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Book Your Visit Today
          <br />
          <span className="text-white/80">Memories Are Waiting.</span>
        </h2>
        <p
          className="text-white/75 max-w-xl mx-auto mb-8 text-lg"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          Whether it's a family outing, birthday bash, or corporate day — we've got the perfect experience for you.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 bg-white text-[oklch(0.62_0.18_38)] font-bold px-8 py-4 rounded-full hover:bg-white/90 transition-all hover:-translate-y-1 shadow-lg text-base"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Book Now <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="tel:+27123456789"
            className="inline-flex items-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-[oklch(0.62_0.18_38)] transition-all text-base"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            <Phone className="w-4 h-4" /> Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
