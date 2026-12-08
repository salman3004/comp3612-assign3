/*
   COMP 3612 Assignment 3 - Art gallery API
   Author: Salman Tajammal

   Starts an Express server that returns painting, artist and gallery data as JSON.
*/
import express from "express";
import { artists, galleries, paintings } from "./modules/data.js";

const app = express();

// the hosting service sets PORT; use 8080 when running on this computer
const PORT = process.env.PORT || 8080;

/* Temporary home route to check the server and data are working. */
app.get("/", (req, res) => {
   res.json({
      message: "Art gallery API is running",
      artists: artists.length,
      galleries: galleries.length,
      paintings: paintings.length
   });
});

app.listen(PORT, () => {
   console.log(`Server running at http://localhost:${PORT}`);
});
