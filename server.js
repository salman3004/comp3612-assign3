/*
   COMP 3612 Assignment 3 - Art gallery API
   Author: Salman Tajammal

   Starts an Express server that returns painting, artist and gallery data as JSON.
*/
import express from "express";
import paintingRoutes from "./routes/paintings.js";
import artistRoutes from "./routes/artists.js";
import galleryRoutes from "./routes/galleries.js";

const app = express();

// the hosting service sets PORT; use 8080 when running on this computer
const PORT = process.env.PORT || 8080;

/* Home route: shows what the API is and which routes it has. */
app.get("/", (req, res) => {
   res.json({
      message: "Art Gallery API by Salman Tajammal",
      routes: [
         "/api/paintings",
         "/api/painting/:id",
         "/api/painting/gallery/:id",
         "/api/painting/artist/:id",
         "/api/painting/year/:min/:max",
         "/api/painting/title/:text",
         "/api/painting/color/:name",
         "/api/artists",
         "/api/artists/:country",
         "/api/galleries",
         "/api/galleries/:country"
      ]
   });
});

// every API route starts with /api
app.use("/api", paintingRoutes);
app.use("/api", artistRoutes);
app.use("/api", galleryRoutes);

app.listen(PORT, () => {
   console.log(`Server running at http://localhost:${PORT}`);
});
