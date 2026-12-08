/*
   Routes for the painting APIs (/api/paintings and /api/painting/...).
*/
import express from "express";
import { paintings } from "../modules/data.js";
import { sendResults } from "../modules/helpers.js";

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

export default router;
