/*
  19TH HOLE — LOCATION SECTION
  Design: Split layout — left: info cards, right: embedded map
  Features: Address, GPS coords with copy, navigation links, driving directions accordion, parking info
  Mobile: Fully responsive, large tap targets for navigation links
*/
import { useEffect, useRef, useState } from "react";
import {
  MapPin, Navigation, Copy, Check, ChevronDown, ChevronUp,
  Car, ParkingCircle, Landmark, ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { MapView } from "@/components/Map";

const ADDRESS = "241 Serene Street, Garsfontein, Pretoria, 0042, South Africa";
const LAT = -25.809;
const LNG = 28.313;
const GPS = `${LAT}, ${LNG}`;

const navLinks = [
  {
    name: "Google Maps",
    icon: "🗺️",
    url: `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`,
    color: "bg-[#4285F4] hover:bg-[#3367D6]",
  },
  {
    name: "Waze",
    icon: "🚗",
    url: `https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes`,
    color: "bg-[#05C8F7] hover:bg-[#04aad4]",
  },
  {
    name: "Apple Maps",
    icon: "🍎",
    url: `https://maps.apple.com/?ll=${LAT},${LNG}&q=19th+Hole+Pretoria`,
    color: "bg-[oklch(0.22_0.01_260)] hover:bg-black",
  },
];

const directions = [
  {
    title: "From the N1 Highway (Garsfontein / Atterbury Off-Ramp)",
    subtitle: "Recommended · ~8–12 min from N1",
    steps: [
      "Take the N1 Highway and exit at the Garsfontein / Atterbury off-ramp.",
      "At the off-ramp, turn onto Atterbury Road heading east (towards Garsfontein).",
      "Continue along Atterbury Road for approximately 3.5 km, passing Menlyn Park Shopping Centre on your left.",
      "Turn right onto Garsfontein Road, heading south.",
      "Continue for approximately 1.2 km.",
      "Turn left onto Serene Street.",
      "19th Hole is at No. 241, on the right-hand side.",
    ],
  },
  {
    title: "From Garsfontein Road (Approaching from the South)",
    subtitle: "Moreleta Park / Faerie Glen · ~10–15 min",
    steps: [
      "Travel north along Garsfontein Road.",
      "Pass Garsfontein High School on your right — you are now close.",
      "Continue for approximately 600 m past the school.",
      "Turn right onto Serene Street.",
      "19th Hole is at No. 241, a short distance down on the right.",
    ],
  },
  {
    title: "From Atterbury Road (Approaching from the West)",
    subtitle: "Lynnwood / Brooklyn / Hatfield · ~15–20 min",
    steps: [
      "Head east along Atterbury Road.",
      "Pass Menlyn Park Shopping Centre on your left — approximately 2 km away.",
      "Continue east along Atterbury Road.",
      "Turn right onto Garsfontein Road, heading south.",
      "After approximately 1.2 km, turn left onto Serene Street.",
      "19th Hole is at No. 241 on the right.",
    ],
  },
  {
    title: "From Solomon Mahlangu Drive (Approaching from the East)",
    subtitle: "Mamelodi / Silverton · ~15–20 min",
    steps: [
      "Travel west along Solomon Mahlangu Drive.",
      "Turn left (south) onto Garsfontein Road.",
      "Continue along Garsfontein Road for approximately 2 km, passing Woodhill Golf Estate on your right.",
      "Turn right onto Serene Street.",
      "19th Hole is at No. 241, on the right-hand side.",
    ],
  },
  {
    title: "From Time Square Casino / SunBet Arena",
    subtitle: "Nearby · ~5–8 min",
    steps: [
      "Exit Time Square Casino onto Olympus Drive heading south.",
      "Turn right onto Garsfontein Road, heading south.",
      "Continue for approximately 1.5 km.",
      "Turn right onto Serene Street.",
      "19th Hole is at No. 241 on the right.",
    ],
  },
];

const landmarks = [
  { name: "Menlyn Park Shopping Centre", distance: "~2.5 km", direction: "North-west" },
  { name: "Time Square Casino (SunBet Arena)", distance: "~2 km", direction: "North" },
  { name: "Garsfontein High School", distance: "~600 m", direction: "South on Garsfontein Rd" },
  { name: "Woodhill Golf Estate", distance: "~1.5 km", direction: "South-east" },
];

export default function LocationSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedGPS, setCopiedGPS] = useState(false);
  const [openDir, setOpenDir] = useState<number | null>(0);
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

  const copyText = async (text: string, type: "address" | "gps") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "address") {
        setCopiedAddress(true);
        setTimeout(() => setCopiedAddress(false), 2000);
      } else {
        setCopiedGPS(true);
        setTimeout(() => setCopiedGPS(false), 2000);
      }
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Could not copy. Please copy manually.");
    }
  };

  return (
    <section id="location" ref={sectionRef} className="py-24 bg-[oklch(0.97_0.015_85)]">
      <div className="container">
        {/* Header */}
        <div className="reveal mb-12">
          <span
            className="text-[oklch(0.62_0.18_38)] text-sm font-semibold uppercase tracking-widest"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Find Us
          </span>
          <h2
            className="text-4xl lg:text-5xl font-extrabold text-[oklch(0.22_0.01_260)] mt-2"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            We're Easy to Find
          </h2>
          <p
            className="text-[oklch(0.50_0.02_85)] mt-2 max-w-xl"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Located in the heart of Garsfontein, Pretoria — just minutes from Menlyn Park and the N1 highway.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left column — info */}
          <div className="space-y-6">
            {/* Address card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.92_0.01_85)]">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[oklch(0.62_0.18_38)]" />
                <h3
                  className="font-bold text-[oklch(0.22_0.01_260)]"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Physical Address
                </h3>
              </div>
              <p
                className="text-[oklch(0.22_0.01_260)] text-sm leading-relaxed mb-4 select-all"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                241 Serene Street<br />
                Garsfontein<br />
                Pretoria, 0042<br />
                South Africa
              </p>
              <button
                onClick={() => copyText(ADDRESS, "address")}
                className="flex items-center gap-2 text-xs font-semibold text-[oklch(0.38_0.12_155)] hover:text-[oklch(0.62_0.18_38)] transition-colors"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {copiedAddress ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedAddress ? "Copied!" : "Copy address"}
              </button>

              {/* GPS */}
              <div className="mt-4 pt-4 border-t border-[oklch(0.92_0.01_85)]">
                <div
                  className="text-xs text-[oklch(0.50_0.02_85)] uppercase tracking-wider mb-2"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  GPS Coordinates
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm font-mono text-[oklch(0.22_0.01_260)] select-all"
                  >
                    {GPS}
                  </span>
                  <button
                    onClick={() => copyText(GPS, "gps")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[oklch(0.38_0.12_155)] hover:text-[oklch(0.62_0.18_38)] transition-colors ml-3"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {copiedGPS ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedGPS ? "Copied!" : "Copy GPS"}
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation links */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.92_0.01_85)]">
              <div className="flex items-center gap-2 mb-4">
                <Navigation className="w-5 h-5 text-[oklch(0.62_0.18_38)]" />
                <h3
                  className="font-bold text-[oklch(0.22_0.01_260)]"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Open in Navigation App
                </h3>
              </div>
              <p
                className="text-xs text-[oklch(0.50_0.02_85)] mb-4"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                Tap a button below to open turn-by-turn directions instantly on your device.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                {navLinks.map((nav) => (
                  <a
                    key={nav.name}
                    href={nav.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 flex-1 py-3.5 rounded-xl text-white font-semibold text-sm transition-all ${nav.color}`}
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    <span className="text-base">{nav.icon}</span>
                    {nav.name}
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>

            {/* Nearby landmarks */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.92_0.01_85)]">
              <div className="flex items-center gap-2 mb-4">
                <Landmark className="w-5 h-5 text-[oklch(0.62_0.18_38)]" />
                <h3
                  className="font-bold text-[oklch(0.22_0.01_260)]"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Nearby Landmarks
                </h3>
              </div>
              <div className="space-y-3">
                {landmarks.map((lm) => (
                  <div
                    key={lm.name}
                    className="flex items-center justify-between py-2 border-b border-[oklch(0.94_0.01_85)] last:border-0"
                  >
                    <span
                      className="text-sm text-[oklch(0.22_0.01_260)] font-medium"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {lm.name}
                    </span>
                    <div className="text-right">
                      <div
                        className="text-xs font-bold text-[oklch(0.38_0.12_155)]"
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {lm.distance}
                      </div>
                      <div
                        className="text-xs text-[oklch(0.65_0.01_85)]"
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {lm.direction}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Parking */}
            <div className="bg-[oklch(0.38_0.12_155)] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-4">
                <ParkingCircle className="w-5 h-5 text-[oklch(0.75_0.12_75)]" />
                <h3
                  className="font-bold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  Parking Information
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Cost", value: "Free for all visitors" },
                  { label: "Overflow", value: "Available during peak times" },
                  { label: "Entrance", value: "Clearly marked from Serene St" },
                  { label: "Security", value: "Secure & well-lit" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 rounded-xl p-3">
                    <div
                      className="text-xs text-white/60 mb-0.5"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="text-sm text-white font-semibold"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — map + directions */}
          <div className="space-y-6">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[oklch(0.92_0.01_85)] h-72 lg:h-80">
              <MapView
                initialCenter={{ lat: LAT, lng: LNG }}
                initialZoom={16}
                onMapReady={(map) => {
                  const marker = new google.maps.marker.AdvancedMarkerElement({
                    position: { lat: LAT, lng: LNG },
                    map,
                    title: "19th Hole — Mini Golf & Family Entertainment",
                  });
                  const infoWindow = new google.maps.InfoWindow({
                    content: `<div style="font-family: DM Sans, sans-serif; padding: 4px;">
                      <strong style="font-family: Syne, sans-serif;">19th Hole</strong><br/>
                      241 Serene Street, Garsfontein<br/>
                      Pretoria, 0042
                    </div>`,
                  });
                  marker.addListener("click", () => infoWindow.open(map, marker));
                  infoWindow.open(map, marker);
                }}
              />
            </div>

            {/* Driving directions accordion */}
            <div className="bg-white rounded-2xl shadow-sm border border-[oklch(0.92_0.01_85)] overflow-hidden">
              <div className="p-6 border-b border-[oklch(0.92_0.01_85)]">
                <div className="flex items-center gap-2">
                  <Car className="w-5 h-5 text-[oklch(0.62_0.18_38)]" />
                  <h3
                    className="font-bold text-[oklch(0.22_0.01_260)]"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    Step-by-Step Driving Directions
                  </h3>
                </div>
                <p
                  className="text-xs text-[oklch(0.50_0.02_85)] mt-1"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Select your route below for detailed directions.
                </p>
              </div>

              {directions.map((dir, i) => (
                <div
                  key={i}
                  className="border-b border-[oklch(0.94_0.01_85)] last:border-0"
                >
                  <button
                    onClick={() => setOpenDir(openDir === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-[oklch(0.97_0.015_85)] transition-colors"
                  >
                    <div>
                      <div
                        className="text-sm font-bold text-[oklch(0.22_0.01_260)] leading-snug"
                        style={{ fontFamily: "Syne, sans-serif" }}
                      >
                        {dir.title}
                      </div>
                      <div
                        className="text-xs text-[oklch(0.62_0.18_38)] mt-0.5"
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {dir.subtitle}
                      </div>
                    </div>
                    {openDir === i ? (
                      <ChevronUp className="w-4 h-4 text-[oklch(0.50_0.02_85)] flex-shrink-0 ml-3" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[oklch(0.50_0.02_85)] flex-shrink-0 ml-3" />
                    )}
                  </button>

                  {openDir === i && (
                    <div className="px-5 pb-5">
                      <ol className="space-y-2.5">
                        {dir.steps.map((step, si) => (
                          <li
                            key={si}
                            className="flex items-start gap-3 text-sm text-[oklch(0.40_0.02_85)]"
                            style={{ fontFamily: "DM Sans, sans-serif" }}
                          >
                            <span
                              className="flex-shrink-0 w-5 h-5 rounded-full bg-[oklch(0.38_0.12_155)] text-white text-xs flex items-center justify-center font-bold mt-0.5"
                              style={{ fontFamily: "Syne, sans-serif" }}
                            >
                              {si + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
