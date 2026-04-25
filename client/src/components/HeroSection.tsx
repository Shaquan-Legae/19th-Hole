/*
  19TH HOLE — HERO SECTION
  Design: Full-bleed cinematic image, dark overlay, bold asymmetric text layout
  Typography: Syne 800 for headline, DM Sans for subtext
  Animations: Staggered fade-in on load
*/
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/hero-main-M7DptRqJq9xebgxECeq8Sa.webp";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollDown = () => {
    document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      {/* Gradient overlay — darker on left for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-[oklch(0.62_0.18_38)] text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Pretoria's Premier Family Venue
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] mb-6 transition-all duration-700 delay-150 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Where Every
            <br />
            <span className="text-[oklch(0.75_0.12_75)]">Putt</span> Tells
            <br />a Story.
          </h1>

          {/* Subtext */}
          <p
            className={`text-lg text-white/80 mb-8 max-w-lg leading-relaxed transition-all duration-700 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Mini golf, birthday parties, corporate events, and great food — all
            in one unforgettable venue in Garsfontein, Pretoria.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <button onClick={scrollToBooking} className="btn-primary text-base px-8 py-3.5">
              Book Now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-outline-white text-base px-8 py-3.5"
            >
              Explore
            </button>
          </div>

          {/* Stats row */}
          <div
            className={`flex flex-wrap gap-8 mt-12 transition-all duration-700 delay-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {[
              { value: "18", label: "Themed Holes" },
              { value: "500+", label: "Events Hosted" },
              { value: "4.9★", label: "Google Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-3xl font-extrabold text-white"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm text-white/60"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
}
