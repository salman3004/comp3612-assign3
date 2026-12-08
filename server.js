/*
   COMP 3612 Assignment 3 - Art gallery API
   Author: Salman Tajammal

   Starts an Express server that returns painting, artist and gallery data as JSON.
*/
import express from "express";
import paintingRoutes from "./routes/paintings.js";

const app = express();

// the hosting service sets PORT; use 8080 when running on this computer
const PORT = process.env.PORT || 8080;

// every API route starts with /api
app.use("/api", paintingRoutes);

app.listen(PORT, () => {
   console.log(`Server running at http://localhost:${PORT}`);
});
