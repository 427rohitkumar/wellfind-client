/**
 * Wellfind Kids (/kids) media and CTA settings.
 *
 * Photos: put files in `public/kids/` and set the path below (for example "/kids/hero.jpg").
 * An empty string shows an illustrated placeholder. Use only photos you own, with the
 * parents' written consent for any child.
 */
export const kidsPhotos = {
  hero: "/kids/hero.jpg", // teacher didi, child and mother together (4:5)
  teacher: "/kids/teacher.jpg", // teacher didi playing with the child (1:1)
  child: "/kids/child.jpg", // child with the learning kit (1:1)
  mother: "/kids/mother.jpg", // mother watching and smiling (1:1)
  momentKit: "/kids/moment-kit.jpg", // child opening the kit (4:3)
  momentPlay: "/kids/moment-play.jpg", // learning through play on the floor (4:3)
  momentDoll: "/kids/moment-doll.jpg", // child teaching a doll to count (4:3)
  writeGrip: "/kids/write-grip.jpg", // teacher didi guiding the child's pencil grip (4:3)
  writeTrace: "/kids/write-trace.jpg", // teacher didi teaching to trace lines and letters (4:3)
  writeSelf: "/kids/write-self.jpg", // child writing on her own (4:3)
};

/** Put the shot video in `public/kids/` and set `src`; `poster` is its still frame. */
export const kidsVideo = {
  src: "",
  poster: "/kids/video-poster.jpg",
};

/** Social share (Open Graph) image for the Kids pages, 1200x630. */
export const kidsOgImage = {
  url: "/kids/og.jpg",
  width: 1200,
  height: 630,
  alt: "Wellfind Kids: Nursery, LKG aur UKG ke liye ghar par learning, Patna",
};

export const KIDS_WHATSAPP_MESSAGE =
  "Namaste! Mujhe Wellfind Kids (Nursery / LKG / UKG) ke baare mein jaankari chahiye.";

export const kidsFaqs = [
  {
    question: "Wellfind Kids kis class ke bachchon ke liye hai?",
    answer: "Nursery, LKG aur UKG ke bachchon ke liye.",
  },
  {
    question: "Class kahan hoti hai?",
    answer: "Aapke ghar par, Patna mein.",
  },
  {
    question: "Bachchon ko kaise sikhaya jata hai?",
    answer:
      "Khel, kahani, rang aur gaano ke saath, hamari learning kit se. Teacher Didi pencil pakadna aur likhna bhi sikhati hain.",
  },
  {
    question: "Shuru kaise karein?",
    answer: "WhatsApp ya phone par bachche ki class aur apna area batayein.",
  },
];
