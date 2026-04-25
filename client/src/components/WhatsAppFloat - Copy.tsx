/*
  19TH HOLE — FLOATING WHATSAPP BUTTON
  Always visible, bottom-right corner
*/
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/27123456789?text=Hi%2C%20I%27d%20like%20to%20book%20at%2019th%20Hole!"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
    </a>
  );
}
