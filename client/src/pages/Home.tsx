/*
  19TH HOLE — HOME PAGE
  Design Philosophy: Playful Premium / Modern Leisure
  Colors: Forest Green (#2d6a4f) + Warm Sand (#f7f3ec) + Coral Orange (#e85d26)
  Typography: Syne (headings) + DM Sans (body)
  Layout: Asymmetric, bold, motion-forward
  
  Sections (in order):
  1. Navbar (sticky)
  2. Hero
  3. Features / Services
  4. Pricing
  5. Menu
  6. Gallery
  7. Testimonials
  8. CTA Banner
  9. Booking Form
  10. Location & Directions
  11. Footer
  12. WhatsApp Float
*/
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import PricingSection from "@/components/PricingSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";
import BookingSection from "@/components/BookingSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <CTABanner />
      <BookingSection />
      <LocationSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
