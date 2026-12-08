/*
   Routes for the gallery APIs (/api/galleries and /api/galleries/country).
*/
import express from "express";
import { galleries } from "../modules/data.js";
import { sendResults, sameText } from "../modules/helpers.js";

const router = express.Router();

/* All galleries */
router.get("/galleries", (req, res) => {
   res.json(galleries);
});

/* Galleries in one country (not case sensitive) */
router.get("/galleries/:country", (req, res) => {
   const results = galleries.filter(g => sameText(g.GalleryCountry, req.params.country));
   sendResults(res, results, `No galleries found in "${req.params.country}"`);
});

export default router;
