/*
  19TH HOLE — MENU SECTION
  Design: Warm sand background, category tabs, food card grid
  Cards: Image + name + price + dietary badges
  Animation: Stagger reveal
*/
import { useEffect, useRef, useState } from "react";

type MenuCategory = "snacks" | "meals" | "drinks" | "desserts";

const menuItems: Record<MenuCategory, { name: string; description: string; price: string; image: string; tags?: string[] }[]> = {
  snacks: [
    { name: "Loaded Nachos", description: "Tortilla chips, cheddar, jalapeños, sour cream & salsa", price: "R89", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Crispy Calamari", description: "Golden fried calamari rings with lemon aioli", price: "R95", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
    { name: "Chicken Wings", description: "6 wings in your choice of sauce: BBQ, Peri-Peri or Honey Garlic", price: "R99", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80" },
    { name: "Cheese Quesadillas", description: "Flour tortilla, melted cheese, peppers & onion", price: "R79", image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400&q=80", tags: ["Vegetarian"] },
  ],
  meals: [
    { name: "The 19th Burger", description: "200g beef patty, bacon, cheddar, lettuce, tomato & our special sauce", price: "R145", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
    { name: "Grilled Chicken Wrap", description: "Grilled chicken breast, avo, rocket & sundried tomato in a toasted wrap", price: "R125", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80" },
    { name: "Margherita Pizza", description: "Hand-stretched base, tomato, mozzarella & fresh basil", price: "R135", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Kids Meal", description: "Mini burger or nuggets + chips + juice box", price: "R75", image: "https://images.unsplash.com/photo-1619881590738-a111d176d906?w=400&q=80", tags: ["Kids"] },
  ],
  drinks: [
    { name: "Thick Milkshake", description: "Vanilla, Chocolate, Strawberry or Caramel — topped with whipped cream", price: "R65", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Fresh Lemonade", description: "Freshly squeezed lemon with mint & a hint of ginger", price: "R45", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80", tags: ["Vegan"] },
    { name: "Craft Sodas", description: "Selection of local craft sodas — Rooibos, Buchu or Fynbos flavours", price: "R35", image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400&q=80", tags: ["Vegan"] },
    { name: "Iced Coffee", description: "Cold brew over ice with your choice of milk & flavour syrup", price: "R55", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
  ],
  desserts: [
    { name: "Waffle Stack", description: "Belgian waffles, vanilla ice cream, chocolate sauce & fresh berries", price: "R85", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Churros & Dip", description: "Cinnamon churros with chocolate or caramel dipping sauce", price: "R65", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Ice Cream Sundae", description: "3 scoops with your choice of toppings: sprinkles, nuts, sauce & cherry", price: "R55", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80", tags: ["Vegetarian"] },
    { name: "Brownie Delight", description: "Warm chocolate brownie with vanilla ice cream & caramel drizzle", price: "R75", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80", tags: ["Vegetarian"] },
  ],
};

const categoryTabs: { key: MenuCategory; label: string; emoji: string }[] = [
  { key: "snacks", label: "Snacks", emoji: "🍟" },
  { key: "meals", label: "Meals", emoji: "🍔" },
  { key: "drinks", label: "Drinks", emoji: "🥤" },
  { key: "desserts", label: "Desserts", emoji: "🍦" },
];

const tagColors: Record<string, string> = {
  Vegetarian: "bg-green-100 text-green-700",
  Vegan: "bg-emerald-100 text-emerald-700",
  Kids: "bg-blue-100 text-blue-700",
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("snacks");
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

  const items = menuItems[activeCategory];

  return (
    <section id="menu" ref={sectionRef} className="py-24 bg-[oklch(0.97_0.015_85)]">
      <div className="container">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="text-[oklch(0.62_0.18_38)] text-sm font-semibold uppercase tracking-widest"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Food & Drinks
            </span>
            <h2
              className="text-4xl lg:text-5xl font-extrabold text-[oklch(0.22_0.01_260)] mt-2"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Fuel the Fun
            </h2>
            <p
              className="text-[oklch(0.50_0.02_85)] mt-2 max-w-md"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              From quick snacks to full meals — our kitchen has something for everyone.
            </p>
          </div>
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === tab.key
                    ? "bg-[oklch(0.38_0.12_155)] text-white shadow-md"
                    : "bg-white text-[oklch(0.22_0.01_260)] border border-[oklch(0.88_0.01_85)] hover:border-[oklch(0.38_0.12_155)]"
                }`}
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {tab.emoji} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.name}
              className="card-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-[oklch(0.92_0.01_85)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3
                    className="text-base font-bold text-[oklch(0.22_0.01_260)] leading-tight"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {item.name}
                  </h3>
                  <span
                    className="text-[oklch(0.62_0.18_38)] font-bold text-base whitespace-nowrap"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {item.price}
                  </span>
                </div>
                <p
                  className="text-xs text-[oklch(0.50_0.02_85)] leading-relaxed mb-3"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {item.description}
                </p>
                {item.tags && (
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[tag] || "bg-gray-100 text-gray-600"}`}
                        style={{ fontFamily: "DM Sans, sans-serif" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <p
            className="text-sm text-[oklch(0.50_0.02_85)]"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Full menu available on-site. Seasonal specials updated regularly. Dietary requirements accommodated on request.
          </p>
        </div>
      </div>
    </section>
  );
}
