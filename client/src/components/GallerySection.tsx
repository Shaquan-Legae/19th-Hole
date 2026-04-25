/*
  19TH HOLE — GALLERY SECTION
  Design: Masonry-style image grid on white background
  Hover: Overlay with caption
  Animation: Stagger reveal
*/
import { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/hero-main-M7DptRqJq9xebgxECeq8Sa.webp", caption: "Family Fun on the Course", category: "Course", tall: false },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/birthday-party-gdT2iXervyK4abWTjdxp3A.webp", caption: "Birthday Celebrations", category: "Parties", tall: true },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/putt-putt-course-f228YC4w9B9QpfaZysS97E.webp", caption: "The Windmill Hole", category: "Course", tall: false },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/corporate-event-RHb27qMKCMsmzaoLudCxtb.webp", caption: "Corporate Team Building", category: "Events", tall: false },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663598986668/mwx963NomPDdLC2ky2tT9a/food-menu-UMFu9qVerP3vMVuiKFxkJE.webp", caption: "Our Kitchen Favourites", category: "Food", tall: true },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", caption: "Event Venue Setup", category: "Venues", tall: false },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80", caption: "Celebrations & Milestones", category: "Parties", tall: false },
  { src: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80", caption: "Mini Golf Action", category: "Course", tall: false },
];

const categories = ["All", "Course", "Parties", "Events", "Food", "Venues"];

export default function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered = filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="py-24 bg-white">
      <div className="container">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="text-[oklch(0.62_0.18_38)] text-sm font-semibold uppercase tracking-widest"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Gallery
            </span>
            <h2
              className="text-4xl lg:text-5xl font-extrabold text-[oklch(0.22_0.01_260)] mt-2"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              See It to Believe It
            </h2>
          </div>
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-[oklch(0.38_0.12_155)] text-white"
                    : "bg-[oklch(0.94_0.01_85)] text-[oklch(0.22_0.01_260)] hover:bg-[oklch(0.90_0.01_85)]"
                }`}
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="stagger columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((img) => (
            <div
              key={img.src}
              className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden"
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.caption}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-4">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div
                    className="text-xs text-white/70 uppercase tracking-wider mb-1"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {img.category}
                  </div>
                  <div
                    className="text-white font-bold text-sm"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {img.caption}
                  </div>
                </div>
                <ZoomIn className="absolute top-4 right-4 w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightbox(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightbox}
            alt="Gallery"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
