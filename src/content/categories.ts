import type { Category } from "./types";

/** The eight portfolio categories. Order here is the order on the site. */
export const categories: Category[] = [
  {
    slug: "lifestyle",
    title: "Lifestyle",
    summary: "Everyday moments, quietly observed.",
    cover: { src: "/images/lifestyle/wagon-wheel.jpg", alt: "Red wagon wheel leaning against a tree stump surrounded by ivy and rosemary", width: 1080, height: 1386, focus: "45% 60%" },
  },
  {
    slug: "portraits",
    title: "Portraits",
    summary: "Individuals, couples and headshots, lit with intention.",
    cover: { src: "/images/portraits/couple-in-the-park.jpg", alt: "A couple sitting close together in a sunlit park, his arm around her", width: 1158, height: 947, focus: "52% 50%" },
  },
  {
    slug: "automotive",
    title: "Automotive",
    summary: "Machines photographed the way their owners see them.",
    cover: { alt: "Automotive photograph", width: 2400, height: 1600, placeholderLabel: "Automotive" },
  },
  {
    slug: "food",
    title: "Food",
    summary: "Plates, kitchens and the people behind them.",
    cover: { src: "/images/food/lunch-bowl.jpg", alt: "Bowl of rice topped with tofu, corn, tomato and green onion on a wooden table", width: 1620, height: 1080, focus: "48% 55%" },
  },
  {
    slug: "products",
    title: "Products",
    summary: "Clean, considered imagery for brands and makers.",
    cover: { alt: "Product photograph", width: 1600, height: 1600, placeholderLabel: "Products" },
  },
  {
    slug: "pets",
    title: "Pets",
    summary: "Personality first, patience always.",
    cover: { alt: "Pet photograph", width: 1600, height: 2000, placeholderLabel: "Pets" },
  },
  {
    slug: "events",
    title: "Events",
    summary: "Celebrations and gatherings, documented in full.",
    cover: { alt: "Event photograph", width: 2400, height: 1600, placeholderLabel: "Events" },
  },
  {
    slug: "nature",
    title: "Nature",
    summary: "Light and landscape across Southern California.",
    cover: { src: "/images/nature/goose-at-the-water.jpg", alt: "Canada goose standing at the edge of a pond", width: 1024, height: 825, focus: "45% 50%" },
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
