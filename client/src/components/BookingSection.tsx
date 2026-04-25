/*
  19TH HOLE — BOOKING SECTION
  Design: Split layout — left: bold green CTA panel, right: white form
  Form: Date, time, guests, package, name, phone, email, notes
  Animation: Reveal on scroll
*/
import { useEffect, useRef, useState } from "react";
import { CalendarDays, Clock, Users, Package, User, Phone, Mail, MessageSquare, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const packages = [
  "Single Round — Putt-Putt",
  "Family Bundle — Putt-Putt",
  "Group Package — Putt-Putt",
  "Starter Birthday Party",
  "Premium Birthday Party",
  "VIP Birthday Party",
  "Courtyard Venue Hire",
  "Main Hall Venue Hire",
  "Exclusive Venue Buyout",
  "Corporate Team Builder",
  "Corporate Day",
  "Private Function",
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30",
];

export default function BookingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", date: "", time: "", guests: "", package: "", notes: "",
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.package) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Booking request received! We'll confirm within 2 hours.");
  };

  const inputClass =
    "w-full bg-[oklch(0.97_0.015_85)] border border-[oklch(0.88_0.01_85)] rounded-xl px-4 py-3 text-sm text-[oklch(0.22_0.01_260)] placeholder-[oklch(0.65_0.01_85)] focus:outline-none focus:border-[oklch(0.38_0.12_155)] focus:ring-2 focus:ring-[oklch(0.38_0.12_155)]/20 transition-all";
  const labelClass = "block text-xs font-semibold text-[oklch(0.40_0.02_85)] mb-1.5 uppercase tracking-wider";

  return (
    <section id="booking" ref={sectionRef} className="py-24 bg-white">
      <div className="container">
        <div className="reveal grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden shadow-2xl">
          {/* Left panel */}
          <div
            className="lg:col-span-2 p-10 lg:p-12 flex flex-col justify-between"
            style={{ background: "oklch(0.26 0.10 155)" }}
          >
            <div>
              <span
                className="text-[oklch(0.75_0.12_75)] text-sm font-semibold uppercase tracking-widest"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                Reservations
              </span>
              <h2
                className="text-3xl lg:text-4xl font-extrabold text-white mt-3 mb-6 leading-tight"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                Book Your
                <br />
                <span className="text-[oklch(0.75_0.12_75)]">Experience</span>
              </h2>
              <p
                className="text-white/70 text-sm leading-relaxed mb-8"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                Fill in your details and we'll confirm your booking within 2 hours. For same-day bookings, please call or WhatsApp us directly and the form.
              </p>

              {/* Contact shortcuts */}
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Call Us", value: "072 720 6321", href: "tel:+27727206321" },
                  { icon: Mail, label: "Email Us", value: "19thholeputtputt@gmail.com", href: "mailto:19thholeputtputt@gmail.com" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[oklch(0.62_0.18_38)] transition-colors">
                      <item.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div
                        className="text-xs text-white/50"
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="text-sm text-white font-medium"
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <div
                className="text-xs text-white/50 uppercase tracking-widest mb-3"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                Opening Hours
              </div>
              {[
                { days: "Mon – Thu", hours: "09:00 – 20:00" },
                { days: "Fri – Sat", hours: "09:00 – 22:00" },
                { days: "Sunday", hours: "09:00 – 19:00" },
                { days: "Public Holidays", hours: "10:00 – 18:00" },
              ].map((row) => (
                <div
                  key={row.days}
                  className="flex justify-between text-sm py-1.5 border-b border-white/5 last:border-0"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  <span className="text-white/60">{row.days}</span>
                  <span className="text-white font-medium">{row.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right form panel */}
          <div className="lg:col-span-3 bg-white p-10 lg:p-12">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-[oklch(0.38_0.12_155)] mb-4" />
                <h3
                  className="text-2xl font-extrabold text-[oklch(0.22_0.01_260)] mb-2"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Booking Request Sent!
                </h3>
                <p
                  className="text-[oklch(0.50_0.02_85)] max-w-sm"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Thank you, {form.name}! We'll confirm your booking via phone or email within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-[oklch(0.62_0.18_38)] font-semibold hover:underline"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Make another booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Personal details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>
                      <User className="inline w-3 h-3 mr-1" />Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      <Phone className="inline w-3 h-3 mr-1" />Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+27 82 000 0000"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    <Mail className="inline w-3 h-3 mr-1" />Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

                {/* Date & time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>
                      <CalendarDays className="inline w-3 h-3 mr-1" />Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      <Clock className="inline w-3 h-3 mr-1" />Preferred Time
                    </label>
                    <select name="time" value={form.time} onChange={handleChange} className={inputClass}>
                      <option value="">Select a time</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests & package */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>
                      <Users className="inline w-3 h-3 mr-1" />Number of Guests
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      placeholder="e.g. 4"
                      min="1"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      <Package className="inline w-3 h-3 mr-1" />Package *
                    </label>
                    <select name="package" value={form.package} onChange={handleChange} className={inputClass} required>
                      <option value="">Select a package</option>
                      {packages.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className={labelClass}>
                    <MessageSquare className="inline w-3 h-3 mr-1" />Special Requests / Notes
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Dietary requirements, accessibility needs, specific requests..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center text-base py-4"
                >
                  Submit Booking Request
                </button>

                <p
                  className="text-xs text-center text-[oklch(0.65_0.01_85)]"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  We'll confirm within 2 hours. No payment required at this stage.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
