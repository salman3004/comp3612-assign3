/*
   Loads the three JSON data files once, when the server starts,
   so every request can use the data without reading the files again.
*/
import fs from "fs";
import path from "path";

/* Read one JSON file from the data folder and turn it into an array. */
function loadJson(fileName) {
   const filePath = path.join(import.meta.dirname, "..", "data", fileName);
   return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export const artists = loadJson("artists.json");
export const galleries = loadJson("galleries.json");
export const paintings = loadJson("paintings-nested.json");
