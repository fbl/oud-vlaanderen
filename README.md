# Heusden through time

A web map that compares historical maps and aerial photos of Heusden (Destelbergen, Belgium) with the map of today.

**Live site:** https://fbl.github.io/oud-vlaanderen/

## Run

```
npm install
npm run dev
```

The page opens at http://localhost:5173/. It needs an internet connection, because all maps load live.

## Use

- **Layers:** drag a row to change its opacity. The other visible layer goes up when you drag one down.
- **Play:** fades through the maps from 1777 to today. Popp is skipped where it has no content.
- **Search:** zooms to an address or place in Flanders or Brussels.
- **URL:** holds the view, opacities, time and search marker, so you can bookmark or share it.

The full page is `docs/index.html`. It has no build step. GitHub Pages serves it from `docs/`, and each push to `main` updates the live site.

## Data

Maps, photos, water and address search come from [Digitaal Vlaanderen](https://www.vlaanderen.be/digitaal-vlaanderen). The Ferraris and Popp maps are from KBR.
