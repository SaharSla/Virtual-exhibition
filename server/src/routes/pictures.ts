// server/src/routes/pictures.ts
// Router that exposes a hardcoded list of pictures with optional search.

import { Router } from "express";

const router = Router();

type Picture = {
  id: string;
  src: string;        // static path served by Express (/static/art/...)
  title: string;
  artist: string;
  description: string;
  year?: number;
  medium?: string;
};

// Files must exist under server/public/art
const pictures: Picture[] = [
  {
    id: "1",
    src: "/static/art/basketball-portrait.jpg",
    title: "Basketball Legend",
    artist: "Local Artist",
    description: "A vibrant portrait in bold colors."
  },
  {
    id: "2",
    src: "/static/art/surf-illustration.jpg",
    title: "Surf Day",
    artist: "Illustrator X",
    description: "Illustration of a surfer riding a wave."
  },

  // NEW: replaces the previous 'Coastal Path' (id 3)
  {
    id: "3",
    src: "/static/art/surfs-up.jpg", // <- make sure this file name matches what you saved
    title: "Surf's Up",
    artist: "Lourry Legarde",
    description: "Energetic large-wave scene with a surfer carving down the face."
  },

  {
    id: "4",
    src: "/static/art/jordan.jpg",
    title: "Jordan Focus",
    artist: "Paul Meijering",
    description: "An iconic portrait of Michael Jordan."
  },
  {
    id: "5",
    src: "/static/art/kobe-collage.jpg",
    title: "Kobe Bryant Collage",
    artist: "Arthur Milligan",
    description: "Dynamic collage capturing different eras of Kobe."
  },
  {
    id: "6",
    src: "/static/art/surfer-wave-abstract.webp",
    title: "Surfer Wave",
    artist: "Abstract Studio",
    description: "Abstract figurative wave with a surfer."
  },
  {
    id: "7",
    src: "/static/art/girl-style.jpg",
    title: "Girl Style",
    artist: "Modern Painter",
    description: "Expressive brushwork of a surfer balancing."
  }
  // Note: id 8 (Beach Girl Illustration) was removed.
];

// GET /api/pictures (optional ?q= for search by title or artist)
router.get("/", (req, res) => {
  const q = (req.query.q ?? "").toString().toLowerCase();
  const result = q
    ? pictures.filter(p =>
        p.title.toLowerCase().includes(q) || p.artist.toLowerCase().includes(q)
      )
    : pictures;
  res.json(result);
});

// GET /api/pictures/:id
router.get("/:id", (req, res) => {
  const pic = pictures.find(p => p.id === req.params.id);
  if (!pic) return res.status(404).json({ error: "not found" });
  res.json(pic);
});

export default router;
