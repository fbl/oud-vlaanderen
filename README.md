# Oud Vlaanderen

A web map that compares historical maps and aerial photos of Heusden (Destelbergen, Belgium) with the map of today. The maps go from Ferraris (1777) to the most recent aerial photo, and there is also a relief layer and a water layer.

**Live site:** https://fbl.github.io/oud-vlaanderen/

## Use

- **Layers:** drag a row to change its opacity. The other visible layer goes up when you drag one down.
- **Order:** drag the ⠿ grip of a row, or use the up and down keys on it. The top layer is also on top on the map. Play stays chronological.
- **Help:** press `?` for the features and a description of each layer. The ⓘ link in a row opens the official data page (in Dutch).
- **Reset:** goes back to the first view, layers and order. The back button of the browser undoes it.
- **Language:** Dutch by default. The link below the layers changes to English (`?lang=en`).
- **Water:** click a stream or pond to see its name. The layer is visible from zoom level 14.
- **Play:** fades through the maps from 1777 to today. Popp is skipped where it has no content.
- **Search:** zooms to an address or place in Flanders or Brussels.
- **URL:** holds the view, opacities, order, time and search marker, so you can bookmark or share it.

## Run

```
npm install
npm run dev
```

The page opens at http://localhost:5173/. It needs an internet connection, because all maps load live.

## Develop

The page is `docs/index.html`, and its text is in `docs/texts.js`. It uses [Leaflet](https://leafletjs.com/) and has no build step. GitHub Pages serves it from `docs/`, and each push to `main` updates the live site.

- **Change a text:** raise the version in `texts.js?v=` in `docs/index.html` too, else a browser can combine the new page with old texts from its cache.
- **Add a layer:** add an entry to `LAYERS`, and its name and description to each language in `TEXTS`.
- **Add a language:** add an entry to `TEXTS`. The link to it appears automatically.
- **Tile loading:** a failed or stalled tile gets up to 4 attempts. The hidden layers load one by one, after the map is still and the visible layers are complete.

## Data

Maps, photos, water and address search come from [Digitaal Vlaanderen](https://www.vlaanderen.be/digitaal-vlaanderen). The Ferraris and Popp maps are from KBR. The topographic maps of 1873, 1904, 1939 and 1969 come from [NGI](https://www.ngi.be).
