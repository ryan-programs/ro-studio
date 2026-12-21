import type { Photo } from "./types";

/** Homepage copy and photographs. Edit here; the page reads from this file. */
export const home = {
  hero: {
    intro: "An independent photography studio in Simi Valley, California, led by Ryan Orozco.",
    photo: {
      src: "/images/nature/canna-lily.jpg",
      alt: "Orange canna lily lit by sun against dark leaves",
      width: 1600,
      height: 1068,
      focus: "50% 50%",
    } satisfies Photo,
    caption: "Canna lily in afternoon light",
  },

  intro: {
    statement:
      "RO STUDIO photographs people, places and the things they make: portraits and pets, cars and kitchens, products and the moments in between.",
    body: [
      "Every session starts with a conversation about what the photographs are for. From there it comes down to light, timing and patience.",
      "What you receive is a carefully edited set, ready to print, publish or share.",
    ],
  },

  featured: {
    wide: {
      photo: {
        src: "/images/nature/wigeons-on-the-pond.jpg",
        alt: "American wigeons and a coot swimming on clear green water",
        width: 1519,
        height: 908,
        focus: "50% 45%",
      } satisfies Photo,
      caption: "Wigeons and a coot on the pond",
    },
    pair: [
      {
        photo: {
          src: "/images/portraits/portrait-by-the-tree.jpg",
          alt: "A man in a blue cap and sunglasses leaning against a tree trunk, chin resting on his fist",
          width: 1131,
          height: 1040,
        } satisfies Photo,
        caption: "Portrait by the tree",
      },
      {
        photo: {
          src: "/images/food/lunch-bowl.jpg",
          alt: "Bowl of rice topped with tofu, corn, tomato and green onion on a wooden table",
          width: 1620,
          height: 1080,
        } satisfies Photo,
        caption: "Poke Oahu, Simi Valley",
      },
    ],
  },

  about: {
    title: "Behind the camera",
    body: "Ryan Orozco started RO STUDIO to make photographs that feel considered rather than staged, whether the subject is a family, a dish or a car.", // TODO: Ryan's own words
    portrait: {
      src: "/images/about/ryan-orozco.jpg",
      alt: "Ryan Orozco, founder of RO STUDIO, in a navy blazer, smiling at the camera",
      width: 1024,
      height: 1280,
    } satisfies Photo,
  },

  contact: {
    title: "Planning a shoot?",
    body: "Tell the studio the date, the place and what you have in mind. Ryan reads and answers every inquiry personally.",
  },
};
