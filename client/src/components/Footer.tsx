/*
  19TH HOLE — FOOTER
  Design: Deep green background, 4-column grid, brand mark
*/
import { Flag, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "oklch(0.20 0.08 155)" }} className="text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[oklch(0.62_0.18_38)] flex items-center justify-center">
                <Flag className="w-4 h-4 text-white fill-white" />
              </div>
              <span
                className="text-white font-bold text-xl"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                19<sup className="text-[oklch(0.62_0.18_38)] text-sm">th</sup> Hole
              </span>
            </div>
            <p
              className="text-white/60 text-sm leading-relaxed mb-6"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Pretoria's premier family entertainment venue. Mini golf, parties, events & great food.
            </p>
            <a
              href="https://wa.me/27727206321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#1ebe5a] transition-colors"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-white font-bold mb-5 text-sm uppercase tracking-widest"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Putt-Putt", href: "#putt-putt" },
                { label: "Birthday Parties", href: "#parties" },
                { label: "Corporate Events", href: "#corporate" },
                { label: "Venue Hire", href: "#venues" },
                { label: "Food & Menu", href: "#menu" },
                { label: "Gallery", href: "#gallery" },
                { label: "Book Now", href: "#booking" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-bold mb-5 text-sm uppercase tracking-widest"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+27727206321"
                  className="flex items-start gap-3 text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.62_0.18_38)]" />
                  <span className="text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
                    072 720 6321
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:19thholeputtputt@gmail.com"
                  className="flex items-start gap-3 text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.62_0.18_38)]" />
                  <span className="text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
                    19thholeputtputt@gmail.com
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.62_0.18_38)]" />
                  <span
                    className="text-sm text-white/60"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    241 Serene Street<br />
                    Garsfontein, Pretoria<br />
                    0042, South Africa
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="text-white font-bold mb-5 text-sm uppercase tracking-widest"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Opening Hours
            </h4>
            <ul className="space-y-2.5">
              {[
                { days: "Mon – Thu", hours: "09:00 – 20:00" },
                { days: "Fri – Sat", hours: "09:00 – 22:00" },
                { days: "Sunday", hours: "09:00 – 19:00" },
                { days: "Public Holidays", hours: "10:00 – 18:00" },
              ].map((row) => (
                <li
                  key={row.days}
                  className="flex justify-between text-sm border-b border-white/5 pb-2.5 last:border-0"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  <span className="text-white/60">{row.days}</span>
                  <span className="text-white font-medium">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            © {new Date().getFullYear()} 19th Hole. All rights reserved.
          </p>
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            241 Serene Street, Garsfontein, Pretoria, 0042
          </p>
        </div>
      </div>
    </footer>
  );
}
