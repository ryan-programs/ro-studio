import type { Photo } from "./types";

/**
 * Services and pricing. This file is the only place prices live:
 * edit an amount here and the Services page, the contact form's
 * package list and any other mention update together.
 */

export type Price =
  | { kind: "fixed"; amount: number }
  | { kind: "from"; amount: number }
  | { kind: "rate"; amount: number; per: string }
  | { kind: "quote" };

export type Package = {
  id: string;
  name: string;
  price: Price;
  /** Shown as "Session". Leave out when it doesn't apply. */
  duration?: string;
  /** Shown as "Edited images". */
  images?: string;
  includes: string[];
};

export type Service = {
  id: string;
  title: string;
  intro: string;
  photo?: Photo;
  packages: Package[];
  notes?: string[];
};

export const formatPrice = (p: Price) => {
  const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
  switch (p.kind) {
    case "fixed":
      return usd(p.amount);
    case "from":
      return `From ${usd(p.amount)}`;
    case "rate":
      return `${usd(p.amount)} per ${p.per}`;
    case "quote":
      return "Custom quote";
  }
};

export const services: Service[] = [
  {
    id: "portraits",
    title: "Portrait photography",
    intro: "Individuals, couples, families and headshots, photographed on location in natural light.",
    photo: {
      src: "/images/portraits/couple-in-the-park.jpg",
      alt: "A couple sitting close together in a sunlit park, his arm around her",
      width: 1158,
      height: 947,
    },
    packages: [
      {
        id: "portrait-mini",
        name: "Mini portrait session",
        price: { kind: "fixed", amount: 85 },
        duration: "20 minutes",
        images: "5",
        includes: ["One location", "Online digital gallery"],
      },
      {
        id: "portrait-classic",
        name: "Classic portrait session",
        price: { kind: "fixed", amount: 150 },
        duration: "45 to 60 minutes",
        images: "12",
        includes: ["One location", "Outfit changes welcome", "Online digital gallery"],
      },
      {
        id: "portrait-signature",
        name: "Signature portrait session",
        price: { kind: "fixed", amount: 225 },
        duration: "Up to 90 minutes",
        images: "25",
        includes: ["Up to two nearby locations", "Multiple outfit options", "Online digital gallery"],
      },
    ],
  },
  {
    id: "automotive",
    title: "Automotive photography",
    intro: "Cars photographed with care for line, finish and detail, for owners, builders and sellers.",
    packages: [
      {
        id: "auto-quick",
        name: "Quick automotive session",
        price: { kind: "fixed", amount: 75 },
        duration: "20 minutes",
        images: "5",
        includes: ["One vehicle", "One location"],
      },
      {
        id: "auto-classic",
        name: "Classic automotive session",
        price: { kind: "fixed", amount: 150 },
        duration: "45 minutes",
        images: "12",
        includes: ["One vehicle", "Multiple angles and detail shots"],
      },
      {
        id: "auto-editorial",
        name: "Automotive editorial",
        price: { kind: "fixed", amount: 250 },
        duration: "90 minutes",
        images: "25",
        includes: ["One vehicle", "Creative compositions and detail photography", "Up to two nearby locations"],
      },
      {
        id: "auto-multi",
        name: "Multi-vehicle session",
        price: { kind: "from", amount: 275 },
        duration: "Customized",
        includes: ["Multiple vehicles", "Edited digital gallery", "Final pricing based on the number of vehicles"],
      },
    ],
    notes: [
      "License plates are removed from any photos shared on the RO STUDIO website or social media.",
      "In your own gallery, plates stay as they are unless you'd like them removed. Just say so when you book.",
    ],
  },
  {
    id: "food-product",
    title: "Food and product photography",
    intro: "Clean, considered images of dishes and products for menus, websites, shops and social media.",
    photo: {
      src: "/images/food/lunch-bowl.jpg",
      alt: "Bowl of rice topped with tofu, corn, tomato and green onion on a wooden table",
      width: 1620,
      height: 1080,
    },
    packages: [
      {
        id: "product-starter",
        name: "Product starter",
        price: { kind: "fixed", amount: 125 },
        images: "5",
        includes: ["One product", "Simple styling and compositions"],
      },
      {
        id: "product-standard",
        name: "Product standard",
        price: { kind: "fixed", amount: 225 },
        images: "12",
        includes: ["Multiple angles and detail shots", "Basic styling"],
      },
      {
        id: "product-premium",
        name: "Product premium",
        price: { kind: "fixed", amount: 375 },
        images: "25",
        includes: ["Creative compositions", "Multiple products or setups", "Detailed styling"],
      },
      {
        id: "commercial-brand",
        name: "Commercial brand photography",
        price: { kind: "quote" },
        includes: [
          "Campaign photography",
          "Product collections",
          "Website and social media imagery",
          "Pricing based on project scope and usage rights",
        ],
      },
    ],
  },
  {
    id: "pets",
    title: "Pet photography",
    intro: "Portraits and candid moments that capture your animal's personality, at their pace.",
    packages: [
      {
        id: "pet-mini",
        name: "Pet mini",
        price: { kind: "fixed", amount: 85 },
        duration: "20 minutes",
        images: "5",
        includes: ["One location"],
      },
      {
        id: "pet-classic",
        name: "Pet classic",
        price: { kind: "fixed", amount: 150 },
        duration: "45 to 60 minutes",
        images: "12",
        includes: ["Individual portraits and candid moments"],
      },
      {
        id: "pet-signature",
        name: "Pet signature",
        price: { kind: "fixed", amount: 225 },
        duration: "Up to 90 minutes",
        images: "25",
        includes: ["Multiple settings", "Creative portraits and candid photography"],
      },
    ],
  },
  {
    id: "events",
    title: "Event photography",
    intro: "Birthdays, gatherings, launches and celebrations, documented from start to finish.",
    packages: [
      {
        id: "event-1h",
        name: "One hour",
        price: { kind: "fixed", amount: 150 },
        duration: "Up to 1 hour of coverage",
        images: "About 20",
        includes: [],
      },
      {
        id: "event-2h",
        name: "Two hours",
        price: { kind: "fixed", amount: 275 },
        duration: "Up to 2 hours of coverage",
        images: "About 40",
        includes: [],
      },
      {
        id: "event-3h",
        name: "Three hours",
        price: { kind: "fixed", amount: 400 },
        duration: "Up to 3 hours of coverage",
        images: "About 60",
        includes: [],
      },
      {
        id: "event-4h",
        name: "Four hours",
        price: { kind: "fixed", amount: 500 },
        duration: "Up to 4 hours of coverage",
        images: "About 80",
        includes: [],
      },
    ],
    notes: ["Additional coverage is $125 per hour.", "Final image counts may vary depending on the event."],
  },
];

/** Fine art prints from the nature and landscape work. */
export const prints = {
  title: "Fine art prints",
  intro: "Nature and landscape photographs, printed to order.",
  photo: {
    src: "/images/nature/canna-lily.jpg",
    alt: "Orange canna lily lit by sun against dark leaves",
    width: 1600,
    height: 1068,
  } satisfies Photo,
  sizes: [
    { size: "Small", price: { kind: "from", amount: 35 } as Price },
    { size: "Medium", price: { kind: "from", amount: 55 } as Price },
    { size: "Large", price: { kind: "from", amount: 85 } as Price },
    { size: "Custom sizes", price: { kind: "quote" } as Price },
  ],
  note: "Print pricing depends on dimensions, paper and finishing.",
};

export const addOns: { name: string; price: Price }[] = [
  { name: "Additional edited image", price: { kind: "fixed", amount: 10 } },
  { name: "Additional 5 edited images", price: { kind: "fixed", amount: 35 } },
  { name: "Extra shooting time", price: { kind: "rate", amount: 40, per: "30 minutes" } },
  { name: "Additional nearby location", price: { kind: "fixed", amount: 25 } },
  { name: "Rush editing", price: { kind: "fixed", amount: 40 } },
  { name: "Travel outside the local service area", price: { kind: "quote" } },
  { name: "Commercial usage licensing", price: { kind: "quote" } },
];

export const bookingTerms = [
  "A 25% booking deposit is required to reserve a session.",
  "The remaining payment is due by the session date.",
  "Final edited images are delivered through an online digital gallery.",
  "RAW, unedited files are not included.",
  "Commercial usage and licensing are quoted separately when applicable.",
  "Prices are introductory and may vary depending on project requirements.",
];

/** Every bookable option, for the contact form's service menu. */
export const bookableOptions = [
  ...services.flatMap((s) => s.packages.map((p) => ({ id: p.id, label: `${p.name} (${formatPrice(p.price)})`, group: s.title }))),
  { id: "prints", label: "Fine art prints", group: prints.title },
];
