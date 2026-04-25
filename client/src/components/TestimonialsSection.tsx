/*
  19TH HOLE — TESTIMONIALS SECTION
  Design: Warm sand background, large quote cards, star ratings
  Animation: Horizontal scroll carousel on mobile, grid on desktop
*/
import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Thandi M.",
    role: "Parent",
    avatar: "TM",
    rating: 5,
    text: "We booked the Premium Party package for my daughter's 7th birthday and it was absolutely perfect. The staff were incredible, the kids had the time of their lives on the course, and the food was delicious. We'll definitely be back!",
    highlight: true,
  },
  {
    name: "Ruan van der Berg",
    role: "Corporate Client",
    avatar: "RV",
    rating: 5,
    text: "Organised our company team-building day here and it exceeded all expectations. The venue is well-maintained, the staff professional, and the putt-putt tournament format was a massive hit with the team.",
    highlight: false,
  },
  {
    name: "Priya Naidoo",
    role: "Regular Visitor",
    avatar: "PN",
    rating: 5,
    text: "My kids ask to come here every weekend! The course is beautifully designed, the food is great value, and it's always clean and well-run. One of the best family spots in Pretoria without a doubt.",
    highlight: false,
  },
  {
    name: "James & Sarah K.",
    role: "Couple",
    avatar: "JK",
    rating: 5,
    text: "Came here for a date night and had such a fun time. The milkshakes are incredible and the course is genuinely challenging. Much better than we expected — we stayed for 3 hours!",
    highlight: false,
  },
  {
    name: "Nomsa Dlamini",
    role: "School Group Organiser",
    avatar: "ND",
    rating: 5,
    text: "Brought a group of 45 Grade 4 learners for an outing and the 19th Hole team handled everything seamlessly. The kids were safe, engaged and absolutely loved every minute. Highly recommend for school trips.",
    highlight: false,
  },
  {
    name: "Pieter Joubert",
    role: "Birthday Dad",
    avatar: "PJ",
    rating: 5,
    text: "Booked the VIP Party for my son's 10th birthday. Worth every rand. The photo booth, the cake, the goodie bags — everything was handled. My son still talks about it months later.",
    highlight: false,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[oklch(0.75_0.12_75)] text-[oklch(0.75_0.12_75)]" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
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
    sectionRef.current?.querySelectorAll(".reveal, .stagger").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[oklch(0.97_0.015_85)]">
      <div className="container">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span
            className="text-[oklch(0.62_0.18_38)] text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            What People Say
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-[oklch(0.22_0.01_260)] mt-2"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Loved by Families
            <br />Across Pretoria
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <StarRating count={5} />
            <span
              className="text-[oklch(0.22_0.01_260)] font-semibold"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              4.9 / 5 on Google Reviews
            </span>
          </div>
        </div>

        {/* Testimonial grid */}
        <div className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`card-lift rounded-2xl p-8 relative ${
                t.highlight
                  ? "bg-[oklch(0.38_0.12_155)] text-white"
                  : "bg-white border border-[oklch(0.92_0.01_85)]"
              }`}
            >
              <Quote
                className={`absolute top-6 right-6 w-8 h-8 ${
                  t.highlight ? "text-white/20" : "text-[oklch(0.88_0.01_85)]"
                }`}
              />
              <StarRating count={t.rating} />
              <p
                className={`mt-4 mb-6 text-sm leading-relaxed ${
                  t.highlight ? "text-white/85" : "text-[oklch(0.40_0.02_85)]"
                }`}
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    t.highlight
                      ? "bg-white/20 text-white"
                      : "bg-[oklch(0.38_0.12_155)] text-white"
                  }`}
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className={`font-bold text-sm ${
                      t.highlight ? "text-white" : "text-[oklch(0.22_0.01_260)]"
                    }`}
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`text-xs ${
                      t.highlight ? "text-white/60" : "text-[oklch(0.50_0.02_85)]"
                    }`}
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
