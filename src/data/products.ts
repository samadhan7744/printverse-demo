export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAt: number;
  rating: number;
  reviews: number;
  stock: "In Stock" | "Low Stock" | "Preorder";
  colors: string[];
  sizes: string[];
  images: string[];
  variants: string[];
  spotlight: string;
  badge: "BEST SELLER" | "TRENDING" | "LIMITED EDITION" | "NEW ARRIVAL" | "MOST POPULAR" | "CUSTOM FAVORITE";
};

const categories = [
  "T-Shirts",
  "Hoodies",
  "Sweatshirts",
  "Mugs",
  "Phone Cases",
  "Posters",
  "Tote Bags",
  "Caps",
  "Stickers",
  "Accessories",
];

const names = [
  "Founder Club",
  "Studio Supply",
  "Launch Day",
  "Creator Uniform",
  "Signal Drop",
  "Brand Mark",
  "Weekend Edit",
  "North Star",
  "Retail Ready",
  "Core Label",
  "Market Day",
  "Team Issue",
  "Archive Fit",
  "Soft Goods",
  "Daily Standard",
  "Premium Blank",
];

const badges: Product["badge"][] = ["BEST SELLER", "TRENDING", "LIMITED EDITION", "NEW ARRIVAL", "MOST POPULAR", "CUSTOM FAVORITE"];

const palettes = [
  ["#f8fafc", "#111827", "#38bdf8", "#f43f5e"],
  ["#d9f99d", "#020617", "#22c55e", "#f8fafc"],
  ["#fde68a", "#171717", "#f97316", "#60a5fa"],
  ["#e0e7ff", "#020617", "#a78bfa", "#f472b6"],
  ["#ccfbf1", "#111827", "#14b8a6", "#f59e0b"],
];

const sizeMap: Record<string, string[]> = {
  "T-Shirts": ["XS", "S", "M", "L", "XL", "XXL"],
  Hoodies: ["S", "M", "L", "XL", "XXL"],
  Sweatshirts: ["S", "M", "L", "XL", "XXL"],
  Caps: ["Classic", "Snapback", "Dad Cap"],
  Posters: ["A4", "A3", "A2", "24x36"],
  Stickers: ["2 in", "3 in", "5 in"],
  Mugs: ["11 oz", "15 oz"],
  "Phone Cases": ["iPhone", "Samsung", "Pixel"],
  "Tote Bags": ["Mini", "Standard", "Market"],
  Accessories: ["One Size"],
};

const svgImage = (title: string, category: string, color: string, accent: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100">
    <defs>
      <linearGradient id="wall" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#f8f5ef"/>
        <stop offset="52%" stop-color="#e8e2d8"/>
        <stop offset="100%" stop-color="#c9c1b5"/>
      </linearGradient>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="${color}"/>
        <stop offset="52%" stop-color="#f9fafb"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="shadow"><feDropShadow dx="0" dy="24" stdDeviation="26" flood-color="#111827" flood-opacity=".22"/></filter>
    </defs>
    <rect width="900" height="1100" fill="url(#wall)"/>
    <rect y="690" width="900" height="410" fill="#d8d0c5"/>
    <ellipse cx="450" cy="815" rx="292" ry="70" fill="#111827" opacity=".18" filter="url(#soft)"/>
    <circle cx="745" cy="190" r="210" fill="${accent}" opacity=".18" filter="url(#soft)"/>
    <circle cx="150" cy="900" r="240" fill="${color}" opacity=".18" filter="url(#soft)"/>
    <rect x="86" y="156" width="170" height="250" rx="28" fill="#ffffff" opacity=".72"/>
    <rect x="654" y="178" width="128" height="210" rx="24" fill="#111827" opacity=".12"/>
    <path d="M275 232h110l65 72 65-72h110l88 150-86 56-40-52v420H313V386l-40 52-86-56 88-150Z" fill="url(#g)" filter="url(#shadow)" stroke="#fff" stroke-opacity=".58" stroke-width="7"/>
    <path d="M356 404h188v156H356z" rx="26" fill="#fff" opacity=".95"/>
    <text x="450" y="472" text-anchor="middle" font-size="40" font-family="Arial" font-weight="900" fill="#111827">PRINT</text>
    <text x="450" y="520" text-anchor="middle" font-size="40" font-family="Arial" font-weight="900" fill="${accent}">VERSE</text>
    <text x="450" y="902" text-anchor="middle" font-size="44" font-family="Arial" font-weight="900" fill="#111827">${title}</text>
    <text x="450" y="958" text-anchor="middle" font-size="26" font-family="Arial" fill="#4b5563">Custom Made. Printed For Brands.</text>
    <text x="450" y="1006" text-anchor="middle" font-size="22" font-family="Arial" font-weight="700" fill="#111827">${category}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const products: Product[] = Array.from({ length: 160 }, (_, index) => {
  const category = categories[index % categories.length];
  const label = `${names[index % names.length]} ${category}`;
  const palette = palettes[index % palettes.length];
  const price = 499 + (index % 12) * 120 + (category === "Hoodies" ? 900 : 0);

  return {
    id: index + 1,
    slug: `${label}-${String(index + 1).padStart(3, "0")}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: label,
    category,
    price,
    compareAt: price + 400 + (index % 5) * 100,
    rating: Number((4.45 + (index % 50) / 100).toFixed(2)),
    reviews: 42 + index * 7,
    stock: index % 13 === 0 ? "Preorder" : index % 7 === 0 ? "Low Stock" : "In Stock",
    colors: palette,
    sizes: sizeMap[category],
    images: [
      svgImage(label, category, palette[0], palette[2]),
      svgImage(label, category, palette[1], palette[3]),
      svgImage(label, category, palette[2], palette[0]),
    ],
    variants: ["Classic Print", "Embroidery", "Oversized Drop", "Creator Pack"],
    badge: badges[index % badges.length],
    spotlight: `A premium ${category.toLowerCase()} option for teams, creators, and growing brands that need retail-ready quality, sharp artwork detail, and reliable made-to-order fulfilment.`,
  };
});

export const featuredProducts = products.slice(0, 12);
export const bestSellers = products.filter((_, index) => index % 9 === 0).slice(0, 8);
export const productCategories = categories;
