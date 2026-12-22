import { categories } from "./categories";
import type { CategorySlug, Photo } from "./types";

export type Project = {
  slug: string;
  title: string;
  category: CategorySlug;
  /** Optional: leave out when there is no place worth naming. */
  location?: string;
  year: number;
  summary: string;
  cover: Photo;
  images: Photo[];
  /** Shown in "Selected projects" on the homepage. */
  featured?: boolean;
};

/**
 * Builds placeholder photo slots for a project. When real photos are ready,
 * replace a project's `cover` and `images` with entries that have a `src`.
 */
const slots = (label: string, sizes: [number, number][]): Photo[] =>
  sizes.map(([width, height], i) => ({
    alt: `${label}, photograph ${i + 1}`,
    width,
    height,
    placeholderLabel: label,
  }));

const P: [number, number] = [1600, 2000]; // portrait 4:5
const L: [number, number] = [2400, 1600]; // landscape 3:2
const S: [number, number] = [1600, 1600]; // square

// TODO: projects marked as samples are development content. Replace them with
// Ryan's real work before launch. Real projects are at the end of the list.
const allProjects: Project[] = [
  {
    slug: "canyon-road-coupe",
    title: "Canyon road coupe",
    category: "automotive",
    location: "Santa Susana Pass",
    year: 2026,
    summary: "A classic coupe on the old pass road, shot from first light.",
    cover: { alt: "Coupe on a canyon road", width: 2400, height: 1600, placeholderLabel: "Automotive" },
    images: slots("Canyon road coupe", [L, L, P, L, S, L]),
  },
  {
    slug: "garage-details",
    title: "Garage details",
    category: "automotive",
    location: "Simi Valley",
    year: 2025,
    summary: "Close studies of a restoration in progress.",
    cover: { alt: "Detail of a car under restoration", width: 1600, height: 2000, placeholderLabel: "Automotive" },
    images: slots("Garage details", [P, S, P, L, P]),
  },
  {
    slug: "ceramics-catalogue",
    title: "Ceramics catalogue",
    category: "products",
    location: "Studio",
    year: 2026,
    summary: "Handmade tableware, photographed on stone and linen.",
    cover: { alt: "Handmade ceramic bowl", width: 1600, height: 1600, placeholderLabel: "Products" },
    images: slots("Ceramics catalogue", [S, S, P, S, L, S]),
  },
  {
    slug: "skincare-launch",
    title: "Skincare launch",
    category: "products",
    location: "Studio",
    year: 2025,
    summary: "Clean product and texture shots for a new line.",
    cover: { alt: "Skincare bottle on stone", width: 1600, height: 2000, placeholderLabel: "Products" },
    images: slots("Skincare launch", [P, S, S, P]),
  },
  {
    slug: "afternoon-in-the-park",
    title: "An afternoon in the park",
    category: "pets",
    location: "Simi Valley",
    year: 2026,
    summary: "A retriever, a tennis ball and very little sitting still.",
    cover: { alt: "Dog running in a park", width: 2400, height: 1600, placeholderLabel: "Pets" },
    images: slots("An afternoon in the park", [L, P, L, P, S]),
  },
  {
    slug: "at-home-with-cats",
    title: "At home with two cats",
    category: "pets",
    location: "Moorpark",
    year: 2025,
    summary: "Quiet portraits in their favourite corners.",
    cover: { alt: "Cat in window light", width: 1600, height: 2000, placeholderLabel: "Pets" },
    images: slots("At home with two cats", [P, P, S, L]),
  },
  {
    slug: "slow-sunday",
    title: "Slow Sunday",
    category: "lifestyle",
    location: "Ventura",
    year: 2026,
    summary: "A family morning, from coffee to the beach.",
    cover: { alt: "Family morning at home", width: 2400, height: 1600, placeholderLabel: "Lifestyle" },
    images: slots("Slow Sunday", [L, P, P, L, S, P]),
  },
  {
    slug: "studio-makers",
    title: "Makers at work",
    category: "lifestyle",
    location: "Los Angeles",
    year: 2025,
    summary: "Independent makers in their workshops.",
    cover: { alt: "Maker at a workbench", width: 1600, height: 2000, placeholderLabel: "Lifestyle" },
    images: slots("Makers at work", [P, L, P, P]),
  },
  {
    slug: "garden-celebration",
    title: "A garden celebration",
    category: "events",
    location: "Simi Valley",
    year: 2026,
    summary: "A milestone birthday under string lights.",
    cover: { alt: "Guests at a garden party", width: 2400, height: 1600, placeholderLabel: "Events" },
    images: slots("A garden celebration", [L, L, P, L, P, L]),
  },
  {
    slug: "launch-evening",
    title: "Launch evening",
    category: "events",
    location: "Los Angeles",
    year: 2025,
    summary: "A product launch, from setup to last guest.",
    cover: { alt: "Product launch event", width: 1600, height: 2000, placeholderLabel: "Events" },
    images: slots("Launch evening", [P, L, L, P]),
  },
  // Real work, from Ryan's photographs.
  {
    slug: "portraits-in-the-park",
    title: "Portraits in the park",
    category: "portraits",
    year: 2026,
    summary: "Relaxed outdoor portraits in dappled afternoon light.",
    cover: {
      src: "/images/portraits/couple-in-the-park.jpg",
      alt: "A couple sitting close together in a sunlit park, his arm around her",
      width: 1158,
      height: 947,
      focus: "52% 50%",
    },
    images: [
      {
        src: "/images/portraits/couple-in-the-park.jpg",
        alt: "A couple sitting close together in a sunlit park, his arm around her",
        width: 1158,
        height: 947,
      },
      {
        src: "/images/portraits/portrait-by-the-tree.jpg",
        alt: "A man in a blue cap and sunglasses leaning against a tree trunk, chin resting on his fist",
        width: 1131,
        height: 1040,
      },
    ],
    featured: true,
  },
  {
    slug: "poke-oahu",
    title: "Poke Oahu, Simi Valley",
    category: "food",
    year: 2026,
    summary: "A colourful bowl photographed in bright midday sun.",
    cover: {
      src: "/images/food/lunch-bowl.jpg",
      alt: "Bowl of rice topped with tofu, corn, tomato and green onion on a wooden table",
      width: 1620,
      height: 1080,
    },
    images: [
      {
        src: "/images/food/lunch-bowl.jpg",
        alt: "Bowl of rice topped with tofu, corn, tomato and green onion on a wooden table",
        width: 1620,
        height: 1080,
      },
    ],
    featured: true,
  },
  {
    slug: "holiday-portrait",
    title: "Holiday portrait",
    category: "portraits",
    year: 2026,
    summary: "A warm, low-light portrait at home beside the Christmas tree.",
    cover: {
      src: "/images/portraits/holiday-portrait.jpg",
      alt: "A man in a black sweater smiling softly in front of a lit Christmas tree",
      width: 1218,
      height: 955,
      focus: "52% 40%",
    },
    images: [
      {
        src: "/images/portraits/holiday-portrait.jpg",
        alt: "A man in a black sweater smiling softly in front of a lit Christmas tree",
        width: 1218,
        height: 955,
      },
    ],
  },
  {
    slug: "local-wildlife",
    title: "Local wildlife",
    category: "nature",
    year: 2026,
    summary: "Wigeons, a coot, Canada geese and a curious squirrel, photographed close to home.",
    cover: {
      src: "/images/nature/wigeons-on-the-pond.jpg",
      alt: "American wigeons and a coot swimming on clear green water",
      width: 1519,
      height: 908,
    },
    images: [
      {
        src: "/images/nature/wigeons-on-the-pond.jpg",
        alt: "American wigeons and a coot swimming on clear green water",
        width: 1519,
        height: 908,
      },
      {
        src: "/images/nature/goose-at-the-water.jpg",
        alt: "Canada goose standing at the edge of a pond",
        width: 1024,
        height: 825,
      },
      {
        src: "/images/nature/goose-on-grass.jpg",
        alt: "Canada goose walking across grass scattered with fallen leaves",
        width: 1115,
        height: 844,
      },
      {
        src: "/images/nature/squirrel-on-fence.jpg",
        alt: "Fox squirrel clinging to a chain-link fence, looking back at the camera",
        width: 424,
        height: 716,
      },
    ],
  },
  {
    slug: "garden-close-ups",
    title: "Garden close-ups",
    category: "nature",
    year: 2026,
    summary: "Flowers, succulents and citrus, photographed up close.",
    cover: {
      src: "/images/nature/canna-lily.jpg",
      alt: "Orange canna lily lit by sun against dark leaves",
      width: 1600,
      height: 1068,
    },
    images: [
      {
        src: "/images/nature/canna-lily.jpg",
        alt: "Orange canna lily lit by sun against dark leaves",
        width: 1600,
        height: 1068,
      },
      {
        src: "/images/nature/statice.jpg",
        alt: "Close-up of purple and white statice flowers on a branching stem against a soft background",
        width: 1620,
        height: 1080,
      },
      {
        src: "/images/nature/panda-plant-succulents.jpg",
        alt: "Two fuzzy, silver-green panda plant succulents with brown-tipped leaves",
        width: 1620,
        height: 1080,
      },
      {
        src: "/images/nature/citrus-on-the-branch.jpg",
        alt: "Two green citrus fruits hanging among dark leaves, the textured peel in sharp focus",
        width: 1620,
        height: 1080,
      },
    ],
  },
  {
    slug: "the-train-trail",
    title: "The Train Trail",
    category: "lifestyle",
    year: 2026,
    summary: "A hand-built garden railway, full of red-painted wood, small details and late afternoon light.",
    featured: true,
    cover: {
      src: "/images/lifestyle/water-tower.jpg",
      alt: "Red wooden model water tower with ladders and an eagle emblem, lit by low golden sun against evergreens",
      width: 1068,
      height: 1602,
      focus: "50% 40%",
    },
    images: [
      {
        src: "/images/lifestyle/handcar.jpg",
        alt: "Wooden railroad handcar model with red wheels on a short length of track beneath trees",
        width: 1620,
        height: 1080,
      },
      {
        src: "/images/lifestyle/water-tower.jpg",
        alt: "Red wooden model water tower with ladders and an eagle emblem, lit by low golden sun against evergreens",
        width: 1068,
        height: 1602,
      },
      {
        src: "/images/lifestyle/garden-train.jpg",
        alt: "Hand-built wooden toy train with a red caboose on a raised track among ivy and pine trees",
        width: 1521,
        height: 1014,
      },
      {
        src: "/images/lifestyle/train-trail-sign.jpg",
        alt: "Carved red Train Trail sign with an arrow, in front of the wooden train on its track",
        width: 1080,
        height: 1185,
      },
      {
        src: "/images/lifestyle/wagon-wheel.jpg",
        alt: "Red wagon wheel leaning against a tree stump surrounded by ivy and rosemary",
        width: 1080,
        height: 1386,
      },
      {
        src: "/images/lifestyle/animal-bench.jpg",
        alt: "Small red bench with a cast-iron back of safari animals on a stone path among plants",
        width: 1620,
        height: 1080,
      },
      {
        src: "/images/lifestyle/log-truck.jpg",
        alt: "Red wooden model log truck carrying small logs, parked on a tree stump",
        width: 1080,
        height: 1620,
      },
      {
        src: "/images/lifestyle/mine-shaft.jpg",
        alt: "Black and white photo of a model mine entrance with rope, a lantern and Danger and Keep Out signs",
        width: 1080,
        height: 1620,
      },
    ],
  },
];

/**
 * Sample projects (no real photos yet) stay in the file for later but are
 * hidden while SHOW_SAMPLES is false. Set it to true to see them again.
 */
const SHOW_SAMPLES = false;
const hasPhotos = (p: Project) => Boolean(p.cover.src);

const categoryRank = (p: Project) => categories.findIndex((c) => c.slug === p.category);

/** The projects the site shows: real work first, then in category order (see categories.ts). */
export const projects: Project[] = allProjects
  .filter((p) => SHOW_SAMPLES || hasPhotos(p))
  .sort((a, b) => Number(hasPhotos(b)) - Number(hasPhotos(a)) || categoryRank(a) - categoryRank(b));

export const projectsIn = (category: CategorySlug) => projects.filter((p) => p.category === category);
export const featuredProjects = () => projects.filter((p) => p.featured);

/** Categories with at least one project to show. Others are hidden everywhere until they have work. */
export const activeCategories = categories.filter((c) => projects.some((p) => p.category === c.slug));
