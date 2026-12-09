# Art Gallery API

A REST API built with **Node.js** and **Express** that returns JSON data about paintings, artists and galleries.
Created for COMP 3612 (Web Development) Assignment 3.

**Author:** Salman Tajammal

**Live API:** https://comp3612-assign3-y4sd.onrender.com

> The API is hosted on Render's free plan, which goes to sleep after a period of inactivity.
> The first request may take up to a minute while the server wakes up; requests after that are fast.

## Technologies

- Node.js (ES modules)
- Express 5
- Hosted on Render

## API Endpoints

| Route | Description |
|---|---|
| `/api/paintings` | All paintings |
| `/api/painting/:id` | The painting with the given id |
| `/api/painting/gallery/:id` | Paintings in the gallery with the given id |
| `/api/painting/artist/:id` | Paintings by the artist with the given id |
| `/api/painting/year/:min/:max` | Paintings whose `yearOfWork` is between `min` and `max` (inclusive) |
| `/api/painting/title/:text` | Paintings whose title contains `text` (not case sensitive) |
| `/api/painting/color/:name` | Paintings with a dominant colour named `name` (not case sensitive) |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists from the given country (not case sensitive) |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries in the given country (not case sensitive) |

If a request matches no data, the API responds with status `404` and a JSON message, for example:

```json
{ "message": "No painting found with id 43374534856" }
```

## Test Links

- [/api/paintings](https://comp3612-assign3-y4sd.onrender.com/api/paintings)
- [/api/painting/433](https://comp3612-assign3-y4sd.onrender.com/api/painting/433)
- [/api/painting/43374534856](https://comp3612-assign3-y4sd.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3612-assign3-y4sd.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3612-assign3-y4sd.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3612-assign3-y4sd.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3612-assign3-y4sd.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3612-assign3-y4sd.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp3612-assign3-y4sd.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3612-assign3-y4sd.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3612-assign3-y4sd.onrender.com/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp3612-assign3-y4sd.onrender.com/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp3612-assign3-y4sd.onrender.com/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://comp3612-assign3-y4sd.onrender.com/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://comp3612-assign3-y4sd.onrender.com/api/artists)
- [/api/artists/Netherlands](https://comp3612-assign3-y4sd.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3612-assign3-y4sd.onrender.com/api/artists/sdfjjsdf)
- [/api/galleries](https://comp3612-assign3-y4sd.onrender.com/api/galleries)
- [/api/galleries/france](https://comp3612-assign3-y4sd.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3612-assign3-y4sd.onrender.com/api/galleries/kcvhvxchbkcj)

## Project Structure

```
├── server.js            # starts the Express server and connects the routes
├── modules/
│   ├── data.js          # loads the JSON data files once at start-up
│   └── helpers.js       # shared helpers (not-found responses, case-insensitive compare)
├── routes/
│   ├── paintings.js     # /api/paintings and /api/painting/... routes
│   ├── artists.js       # /api/artists routes
│   └── galleries.js     # /api/galleries routes
└── data/                # artists, galleries and paintings JSON files
```

## Running Locally

Requires [Node.js](https://nodejs.org) 20.11 or later.

```bash
npm install
npm start
```

The API then runs at http://localhost:8080, for example http://localhost:8080/api/paintings.
