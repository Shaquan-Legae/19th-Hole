/*
  19TH HOLE — FEATURES / SERVICES SECTION
  Design: Asymmetric card grid on warm sand background
  Cards: Image + icon + title + description + CTA link
  Animation: Stagger reveal on scroll
*/
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

const PUTT_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/putt-putt-course-f228YC4w9B9QpfaZysS97E.webp";
const BIRTHDAY_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/birthday-party-gdT2iXervyK4abWTjdxp3A.webp";
const CORPORATE_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/corporate-event-RHb27qMKCMsmzaoLudCxtb.webp";
const FOOD_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/food-menu-UMFu9qVerP3vMVuiKFxkJE.webp";

const features = [
  {
    id: "putt-putt",
    emoji: "⛳",
    title: "Putt-Putt",
    subtitle: "18 Themed Holes",
    description:
      "Challenge yourself on our beautifully designed 18-hole mini golf course. Fun for all ages — from toddlers to grandparents.",
    image: PUTT_IMG,
    cta: "View Pricing",
    href: "#pricing",
    accent: "oklch(0.38 0.12 155)",
    large: true,
  },
  {
    id: "parties",
    emoji: "🎂",
    title: "Birthday Parties",
    subtitle: "Unforgettable Celebrations",
    description:
      "Let us handle everything. Customisable party packages with food, decorations, and dedicated staff.",
    image: BIRTHDAY_IMG,
    cta: "See Packages",
    href: "#pricing",
    accent: "oklch(0.62 0.18 38)",
    large: false,
  },
  {
    id: "corporate",
    emoji: "🏆",
    title: "Corporate Events",
    subtitle: "Team Building & Functions",
    description:
      "From team-building tournaments to private venue hire — we create memorable corporate experiences.",
    image: CORPORATE_IMG,
    cta: "Get a Quote",
    href: "#booking",
    accent: "oklch(0.62 0.18 38)",
    large: false,
  },
  {
    id: "menu",
    emoji: "🍔",
    title: "Food & Drinks",
    subtitle: "Fuel the Fun",
    description:
      "Burgers, snacks, milkshakes, and more. Our on-site kitchen keeps everyone energised and happy.",
    image: FOOD_IMG,
    cta: "View Menu",
    href: "#menu",
    accent: "oklch(0.38 0.12 155)",
    large: false,
  },
  {
    id: "venues",
    emoji: "🏛️",
    title: "Venue Hire",
    subtitle: "Private & Group Bookings",
    description:
      "Host your next private function in our versatile event spaces. Fully equipped with catering options.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    cta: "Enquire Now",
    href: "#booking",
    accent: "oklch(0.38 0.12 155)",
    large: false,
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const els = sectionRef.current?.querySelectorAll(".reveal, .stagger");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-[oklch(0.97_0.015_85)]">
      <div className="container">
        {/* Section header */}
        <div className="reveal mb-16 max-w-xl">
          <span
            className="text-[oklch(0.62_0.18_38)] text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            What We Offer
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-[oklch(0.22_0.01_260)] mt-2 leading-tight"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Everything You Need
            <br />
            for a Perfect Day Out
          </h2>
        </div>

        {/* Feature grid */}
        <div className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large feature card */}
          <div
            id={features[0].id}
            className="card-lift lg:col-span-2 lg:row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer min-h-[360px] lg:min-h-[480px]"
            onClick={() => scrollTo(features[0].href)}
          >
            <img
              src={features[0].image}
              alt={features[0].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="text-3xl mb-2">{features[0].emoji}</div>
              <div
                className="text-xs text-white/70 uppercase tracking-widest mb-1"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {features[0].subtitle}
              </div>
              <h3
                className="text-3xl font-extrabold text-white mb-2"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {features[0].title}
              </h3>
              <p
                className="text-white/80 text-sm mb-4 max-w-sm"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {features[0].description}
              </p>
              <span className="inline-flex items-center gap-2 text-[oklch(0.75_0.12_75)] font-semibold text-sm group-hover:gap-3 transition-all">
                {features[0].cta} <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Smaller cards */}
          {features.slice(1).map((feature) => (
            <div
              key={feature.id}
              id={feature.id}
              className="card-lift relative rounded-2xl overflow-hidden group cursor-pointer min-h-[220px]"
              onClick={() => scrollTo(feature.href)}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-2xl mb-1">{feature.emoji}</div>
                <div
                  className="text-xs text-white/70 uppercase tracking-widest mb-1"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {feature.subtitle}
                </div>
                <h3
                  className="text-xl font-extrabold text-white mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {feature.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[oklch(0.75_0.12_75)] font-semibold text-sm group-hover:gap-2.5 transition-all">
                  {feature.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
