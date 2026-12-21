import type { Photo } from "./types";

/**
 * About page copy, written from Ryan's own answers. Edit freely.
 */
export const about = {
  portrait: {
    src: "/images/about/ryan-orozco.jpg",
    alt: "Ryan Orozco, founder of RO STUDIO, in a navy blazer, smiling at the camera",
    width: 1024,
    height: 1280,
  } satisfies Photo,

  intro: "RO STUDIO is the independent photography studio of Ryan Orozco, based in Simi Valley, California.",

  bio: [
    "Ryan first picked up a camera in his high school yearbook class and has been photographing ever since. He is drawn to anything that could make a beautiful picture, from a portrait in afternoon light to a goose at the edge of a pond. The first photograph he was truly proud of is the orange canna lily on the homepage of this site.",
    "What he enjoys most is meeting people, which is why portraits are his favourite work, alongside food photography. Sessions are relaxed and fun by design: the more at ease you are, the more the photographs look like you.",
    "He also photographs products, cars, pets, events and the natural world close to home, always with an eye for the small details that turn a good picture into one worth keeping.",
    "As a local high school student, Ryan knows Simi Valley well, and its parks are among his favourite places to shoot. When he isn't behind the camera, you will usually find him reading.",
  ],

  philosophy: [
    {
      title: "Every detail",
      body: "The angle of the light, a stray hair, the reflection on a fender. Small things decide whether a photograph works, so they get looked after before the shutter is pressed.",
    },
    {
      title: "Every moment",
      body: "The best frames are often the unplanned ones: a laugh between poses, a dog that won't sit still. Sessions stay relaxed and fun to leave room for them.",
    },
    {
      title: "Made to be used",
      body: "Photographs are edited with care and delivered in an online gallery, ready to print, publish or share.",
    },
  ],

  /** A real sequence, so it is numbered on the page. */
  process: [
    { title: "Inquiry", body: "Send a few details through the contact form: what you need, when and where." },
    { title: "Plan", body: "Ryan replies to confirm the details. A 25% deposit reserves your date." },
    { title: "Session", body: "The shoot itself, at the pace your subject needs. The remaining balance is due by the session date." },
    { title: "Gallery", body: "Your professionally edited images arrive in a private online gallery." },
  ],
};
