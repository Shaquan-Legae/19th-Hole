/*
  19TH HOLE — PRICING SECTION
  Design: Tabbed pricing cards on deep green background
  Cards: Tiered pricing with inclusions list
  Animation: Reveal on scroll
*/
import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight } from "lucide-react";

type PricingCategory = "putt-putt" | "parties" | "venues" | "corporate";

const pricingData: Record<PricingCategory, { title: string; plans: { name: string; price: string; unit: string; highlight?: boolean; features: string[]; cta: string }[] }> = {
  "putt-putt": {
    title: "Putt-Putt Pricing",
    plans: [
      {
        name: "Single Round",
        price: "R85",
        unit: "per person",
        features: [
          "1 full 18-hole round",
          "Putter & ball included",
          "Valid any day",
          "No time limit",
        ],
        cta: "Book a Round",
      },
      {
        name: "Family Bundle",
        price: "R280",
        unit: "2 adults + 2 kids",
        highlight: true,
        features: [
          "2 full 18-hole rounds (adults)",
          "2 full 18-hole rounds (kids)",
          "Putter & ball included",
          "10% food voucher included",
          "Best value for families",
        ],
        cta: "Book Family Bundle",
      },
      {
        name: "Group Package",
        price: "R65",
        unit: "per person (10+)",
        features: [
          "1 full 18-hole round",
          "Putter & ball included",
          "Group coordinator assigned",
          "Flexible scheduling",
        ],
        cta: "Book Group",
      },
    ],
  },
  parties: {
    title: "Birthday Party Packages",
    plans: [
      {
        name: "Starter Party",
        price: "R1,800",
        unit: "up to 10 kids",
        features: [
          "2 hours venue use",
          "1 round of putt-putt",
          "Basic décor (balloons & tablecloth)",
          "Juice & popcorn per child",
          "Party host included",
        ],
        cta: "Book Starter",
      },
      {
        name: "Premium Party",
        price: "R3,200",
        unit: "up to 15 kids",
        highlight: true,
        features: [
          "3 hours venue use",
          "2 rounds of putt-putt",
          "Full themed décor",
          "Meal + juice per child",
          "Birthday cake (1 tier)",
          "Dedicated party host",
          "Photo opportunity setup",
        ],
        cta: "Book Premium",
      },
      {
        name: "VIP Party",
        price: "R5,500",
        unit: "up to 25 kids",
        features: [
          "4 hours exclusive venue use",
          "Unlimited putt-putt",
          "Premium themed décor",
          "Full meal + dessert per child",
          "Custom birthday cake",
          "2 dedicated hosts",
          "Goodie bags for all guests",
          "Photo booth included",
        ],
        cta: "Book VIP",
      },
    ],
  },
  venues: {
    title: "Venue Hire",
    plans: [
      {
        name: "Courtyard",
        price: "R2,500",
        unit: "half day (4 hrs)",
        features: [
          "Up to 40 guests",
          "Outdoor setting",
          "Basic AV setup",
          "Parking included",
          "Catering optional",
        ],
        cta: "Book Courtyard",
      },
      {
        name: "Main Hall",
        price: "R4,800",
        unit: "full day (8 hrs)",
        highlight: true,
        features: [
          "Up to 120 guests",
          "Indoor air-conditioned",
          "Full AV & sound system",
          "Tables & chairs included",
          "Dedicated event coordinator",
          "Parking for 60+ cars",
        ],
        cta: "Book Main Hall",
      },
      {
        name: "Exclusive Buyout",
        price: "R9,500",
        unit: "full day",
        features: [
          "Entire venue exclusive use",
          "Up to 200 guests",
          "Full AV & lighting rig",
          "Putt-putt course included",
          "Catering coordination",
          "Security & parking management",
        ],
        cta: "Book Buyout",
      },
    ],
  },
  corporate: {
    title: "Corporate Packages",
    plans: [
      {
        name: "Team Builder",
        price: "Quote",
        unit: "per group",
        features: [
          "Putt-putt tournament format",
          "Scoring & leaderboard",
          "Light refreshments",
          "Up to 20 participants",
          "2–3 hours",
        ],
        cta: "Request Quote",
      },
      {
        name: "Corporate Day",
        price: "Quote",
        unit: "per group",
        highlight: true,
        features: [
          "Full venue hire",
          "Putt-putt tournament",
          "Breakfast or lunch included",
          "Up to 60 participants",
          "MC & event facilitation",
          "Branded score cards",
          "Prize giving ceremony",
        ],
        cta: "Request Quote",
      },
      {
        name: "Private Function",
        price: "Quote",
        unit: "custom",
        features: [
          "Fully customisable",
          "Any group size",
          "Full catering options",
          "AV & entertainment",
          "Dedicated account manager",
          "Post-event report",
        ],
        cta: "Request Quote",
      },
    ],
  },
};

const tabs: { key: PricingCategory; label: string; emoji: string }[] = [
  { key: "putt-putt", label: "Putt-Putt", emoji: "⛳" },
  { key: "parties", label: "Parties", emoji: "🎂" },
  { key: "venues", label: "Venues", emoji: "🏛️" },
  { key: "corporate", label: "Corporate", emoji: "🏆" },
];

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingCategory>("putt-putt");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const current = pricingData[activeTab];

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24"
      style={{ background: "oklch(0.26 0.10 155)" }}
    >
      <div className="container">
        {/* Header */}
        <div className="reveal text-center mb-12">
          <span
            className="text-[oklch(0.75_0.12_75)] text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Transparent Pricing
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-white mt-2"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Choose Your Experience
          </h2>
          <p
            className="text-white/60 mt-3 max-w-xl mx-auto"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            No hidden fees. No surprises. Just great value for unforgettable moments.
          </p>
        </div>

        {/* Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-[oklch(0.62_0.18_38)] text-white shadow-lg"
                  : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
              }`}
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              <span>{tab.emoji}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {current.plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "bg-[oklch(0.62_0.18_38)] shadow-2xl scale-105"
                  : "bg-white/10 hover:bg-white/15"
              }`}
            >
              {plan.highlight && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[oklch(0.75_0.12_75)] text-[oklch(0.22_0.01_260)] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Most Popular
                </div>
              )}

              <div
                className="text-3xl font-extrabold text-white mb-1"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {plan.price}
              </div>
              <div
                className="text-sm text-white/60 mb-4"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {plan.unit}
              </div>
              <h3
                className="text-xl font-bold text-white mb-6"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {plan.name}
              </h3>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-white/80"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    <Check className="w-4 h-4 text-[oklch(0.75_0.12_75)] mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToBooking}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all ${
                  plan.highlight
                    ? "bg-white text-[oklch(0.62_0.18_38)] hover:bg-white/90"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
