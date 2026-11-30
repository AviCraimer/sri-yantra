# Sri Yantra Colour Studio

A small web app for colouring the Śrī Yantra part by part, for after-image meditation practice. You see the yantra you gaze at beside its exact colour inverse or a predicted after-image, and you can export it as a PDF, an image or an animation.

## What's here

- `index.html`: the whole app (plain HTML, CSS and JavaScript, no build step).
- `yantra.svg`: the yantra drawing. Its fills are CSS variables, one per part.
- `presets.json`: the starter palettes (Contrasting Rings, Green Vermillion, Black and White).
- `ziggurat.json`: the depth data for the 3D (stereo) views.
- `areas.json`: how much of the drawing each part covers, used by the after-image model.
- `tools/standalone.py` and `tools/standalone_shim.js`: rebuild this copy from the version that runs as a Claude artifact.

## Running it

Serve the folder from any static web server, for example GitHub Pages (Settings → Pages → deploy from `main`, root folder). Opening `index.html` straight from disk won't work, because the page loads its JSON and SVG files with `fetch`.

Locally:

```
python3 -m http.server
```

Then open http://localhost:8000.

## How this copy differs from the Claude artifact

- **Saved palettes** are kept in each visitor's own browser (`localStorage`), not in a shared database.
- **Downloads** are ordinary browser downloads, so they work for everyone.
- **Calibrate** (fitting the after-image model to one person's eyes) is left out.

PDF export uses [jsPDF](https://github.com/parallax/jsPDF) and [svg2pdf.js](https://github.com/yWorks/svg2pdf.js), loaded from jsDelivr.

## Rebuilding from the artifact version

```
python3 tools/standalone.py PATH_TO_ARTIFACT_FOLDER .
```

This copies the artifact's files here and patches `index.html`: a stand-in for Claude's runtime keeps palettes in `localStorage`, the Save row is shown to everyone, and the note about storage is reworded.
