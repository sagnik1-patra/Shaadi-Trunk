
// ===================== data.js (enhanced) =====================
// Mock inventory for ShaadiTrunk with variants & swatches
const INVENTORY = [
  {
    id: 101,
    title: "Embroidered Lehenga — Ruby Bloom",
    category: "Lehenga",
    icon: "ri-flower-line",
    designer: "Neelam Rao",
    city: ["Mumbai","Delhi","Bengaluru"],
    sizes: ["XS","S","M","L","XL"],
    colors: [
      {name:"Ruby", hex:"#b91c1c"},
      {name:"Emerald", hex:"#065f46"},
      {name:"Sapphire", hex:"#1e3a8a"}
    ],
    variants: [
      {name:"Ruby Bloom", img:"https://images.unsplash.com/photo-1631049552073-1e4e1c22bb70?w=900&q=80"},
      {name:"Emerald Vine", img:"https://images.unsplash.com/photo-1607346256330-dee7af15f7ec?w=900&q=80"},
      {name:"Sapphire Sky", img:"https://images.unsplash.com/photo-1607345016291-16b4aa7ddc6f?w=900&q=80"}
    ],
    rental_tiers: [
      {days:3, price: 3499},
      {days:5, price: 4299},
      {days:7, price: 4999}
    ],
    deposit: 2000,
    images: [
      "https://images.unsplash.com/photo-1621788985641-431adaf0f1b3?w=900&q=80",
      "https://images.unsplash.com/photo-1612336307425-83edbe88e9ee?w=900&q=80"
    ],
    blocked_dates: ["2025-08-17","2025-08-23","2025-09-01"],
    partial_dates: ["2025-08-20","2025-08-30"],
    fit_notes: "Best for 5'1"–5'8"; adjustable cancan; blouse hooks included."
  },
  {
    id: 102,
    title: "Classic Sherwani — Ivory Gold",
    category: "Sherwani",
    icon: "ri-shirt-line",
    designer: "Arif & Sons",
    city: ["Delhi","Lucknow","Jaipur"],
    sizes: ["S","M","L","XL","XXL"],
    colors: [
      {name:"Ivory", hex:"#faf4e6"},
      {name:"Sand", hex:"#e7d6b6"}
    ],
    variants: [
      {name:"Ivory Gold", img:"https://images.unsplash.com/photo-1592878904946-b3cd4a808ccb?w=900&q=80"},
      {name:"Sand Gold", img:"https://images.unsplash.com/photo-1592877425785-3305df3e611e?w=900&q=80"}
    ],
    rental_tiers: [
      {days:3, price: 2999},
      {days:5, price: 3699},
      {days:7, price: 4299}
    ],
    deposit: 1500,
    images: [
      "https://images.unsplash.com/photo-1592876457435-71df4cf0bf01?w=900&q=80",
      "https://images.unsplash.com/photo-1593032457860-67c4e0d45493?w=900&q=80"
    ],
    blocked_dates: ["2025-08-15","2025-08-28"],
    partial_dates: ["2025-09-03"],
    fit_notes: "Includes dupatta & brooch; best paired with mojris."
  },
  {
    id: 103,
    title: "Polki Necklace Set — Rajwada",
    category: "Jewelry",
    icon: "ri-gemini-line",
    designer: "Hema Jewels",
    city: ["Mumbai","Hyderabad","Ahmedabad"],
    sizes: ["One Size"],
    colors: [{name:"Antique Gold", hex:"#c9a227"}],
    variants: [
      {name:"Antique Gold", img:"https://images.unsplash.com/photo-1603575449230-34f3ac1182ed?w=900&q=80"},
      {name:"Emerald Accent", img:"https://images.unsplash.com/photo-1622445275543-cd0e9f1d4a74?w=900&q=80"}
    ],
    rental_tiers: [
      {days:3, price: 1899},
      {days:5, price: 2399}
    ],
    deposit: 1000,
    images: [],
    blocked_dates: ["2025-08-19","2025-08-20"],
    partial_dates: [],
    fit_notes: "Lightweight alloy; anti-tarnish coat."
  },
  {
    id: 104,
    title: "Sangeet Gown — Midnight Shimmer",
    category: "Gown",
    icon: "ri-star-sparkle-line",
    designer: "Studio Ziva",
    city: ["Bengaluru","Chennai","Pune"],
    sizes: ["S","M","L"],
    colors: [{name:"Navy", hex:"#0b1b4a"},{name:"Wine", hex:"#581845"}],
    variants: [
      {name:"Midnight", img:"https://images.unsplash.com/photo-1542060748-10c28b62716d?w=900&q=80"},
      {name:"Wine", img:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=900&q=80"}
    ],
    rental_tiers: [
      {days:3, price: 2599},
      {days:5, price: 3199}
    ],
    deposit: 1200,
    images: [],
    blocked_dates: ["2025-08-16"],
    partial_dates: ["2025-08-27","2025-08-31"],
    fit_notes: "Stretch bodice; length alterable up to 2 inches."
  }
];

const CATEGORIES = [
  {name:"All", icon:"ri-sparkling-2-line"},
  {name:"Lehenga", icon:"ri-flower-line"},
  {name:"Sherwani", icon:"ri-shirt-line"},
  {name:"Gown", icon:"ri-star-sparkle-line"},
  {name:"Jewelry", icon:"ri-gemini-line"}
];
const CITIES = ["All","Mumbai","Delhi","Bengaluru","Hyderabad","Chennai","Pune","Ahmedabad","Jaipur","Lucknow"];
