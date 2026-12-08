/*
   Routes for the painting APIs (/api/paintings and /api/painting/...).
*/
import express from "express";
import { paintings } from "../modules/data.js";
import { sendResults, sameText } from "../modules/helpers.js";

const router = express.Router();

/* All paintings */
router.get("/paintings", (req, res) => {
   res.json(paintings);
});

/* One painting by its id */
router.get("/painting/:id", (req, res) => {
   const id = Number(req.params.id);
   const painting = paintings.find(p => p.paintingID === id);

   if (painting) {
      res.json(painting);
   } else {
      res.status(404).json({ message: `No painting found with id ${req.params.id}` });
   }
});

/* Paintings held by one gallery */
router.get("/painting/gallery/:id", (req, res) => {
   const id = Number(req.params.id);
   const results = paintings.filter(p => p.gallery.galleryID === id);
   sendResults(res, results, `No paintings found for gallery id ${req.params.id}`);
});

/* Paintings by one artist */
router.get("/painting/artist/:id", (req, res) => {
   const id = Number(req.params.id);
   const results = paintings.filter(p => p.artist.artistID === id);
   sendResults(res, results, `No paintings found for artist id ${req.params.id}`);
});

/* Paintings made between two years (including both years) */
router.get("/painting/year/:min/:max", (req, res) => {
   const min = Number(req.params.min);
   const max = Number(req.params.max);
   const results = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
   sendResults(res, results, `No paintings found between ${req.params.min} and ${req.params.max}`);
});

/* Paintings whose title contains the text (not case sensitive) */
router.get("/painting/title/:text", (req, res) => {
   const text = req.params.text.toLowerCase();
   const results = paintings.filter(p => p.title.toLowerCase().includes(text));
   sendResults(res, results, `No paintings found with "${req.params.text}" in the title`);
});

/* Paintings that have a dominant colour with this name (not case sensitive) */
router.get("/painting/color/:name", (req, res) => {
   const results = paintings.filter(p =>
      p.details.annotation.dominantColors.some(color => sameText(color.name, req.params.name))
   );
   sendResults(res, results, `No paintings found with the colour "${req.params.name}"`);
});

export default router;
