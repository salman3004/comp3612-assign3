/*
   Routes for the artist APIs (/api/artists and /api/artists/country).
*/
import express from "express";
import { artists } from "../modules/data.js";
import { sendResults, sameText } from "../modules/helpers.js";

const router = express.Router();

/* All artists */
router.get("/artists", (req, res) => {
   res.json(artists);
});

/* Artists from one country (not case sensitive) */
router.get("/artists/:country", (req, res) => {
   const results = artists.filter(a => sameText(a.Nationality, req.params.country));
   sendResults(res, results, `No artists found from "${req.params.country}"`);
});

export default router;
