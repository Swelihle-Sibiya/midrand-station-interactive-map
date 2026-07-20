# Gautrain Midrand Station — Interactive Study Area Map

An **R** workflow that builds an interactive web map of the **Gautrain Midrand Station** precinct (Midrand, Gauteng, South Africa) from features digitised in **Google Earth Pro**. Station infrastructure and pedestrian access paths are imported as KML, cleaned with `sf`, and rendered as a layered interactive map with `mapview` (Leaflet under the hood).

![Language](https://img.shields.io/badge/language-R-276DC3?logo=r&logoColor=white)
![Spatial](https://img.shields.io/badge/spatial-sf%20%2B%20mapview-blue)
![Source](https://img.shields.io/badge/digitised%20in-Google%20Earth%20Pro-green)
![Format](https://img.shields.io/badge/data-KML%20(WGS%2084)-yellow)

---

## Overview

The map assembles seven hand-digitised layers of the station precinct into a single interactive view — useful as a base for station-access analysis, walkability assessment, or precinct planning around the Midrand Gautrain stop.

| Layer | Geometry | Map colour | Description |
|-------|----------|------------|-------------|
| `station platform` | Polygon | red | Station platform footprint |
| `Railway` | LineString | blue | Gautrain rail alignment through the site |
| `parking` | Polygon | black | Station parking area |
| `Path 1` | LineString | green | Pedestrian access path |
| `Path 2` | LineString | orange | Pedestrian access path |
| `Path 3` | LineString | purple | Pedestrian access path |
| `Path 4` | LineString | yellow | Pedestrian access path |

## Data

- **Source:** features digitised manually in **Google Earth Pro 7.3** over satellite imagery and exported as individual `.kml` files (one placemark per file).
- **CRS:** KML is natively geographic **WGS 84 (EPSG:4326)** — `sf` reads this automatically, and `mapview`/Leaflet reproject to Web Mercator (EPSG:3857) for display.
- **Dimensionality:** Google Earth exports XYZ coordinates (a zero-valued altitude). `st_zm()` drops the Z ordinate so all layers are clean 2D geometries — this avoids rendering and geoprocessing quirks downstream.

## Workflow

1. **Import** — each KML layer is read into an `sf` object with `st_read()`
2. **Clean** — `st_zm()` converts XYZ → XY (drops the altitude ordinate) for all seven layers
3. **Visualise** — layers are composed into one interactive map by adding `mapview()` calls, each with a distinct colour; the result renders in the RStudio Viewer/browser with pan, zoom, basemap switching, layer toggling, and attribute popups

## Tech stack

| Package | Role |
|---------|------|
| `sf` | Simple Features I/O and geometry handling (KML import, `st_zm`) |
| `mapview` | Quick interactive Leaflet maps from `sf` objects |
| `leaflet` | Underlying interactive-map engine (available for finer control) |
| `tmap` | Thematic mapping alternative (static/interactive) |
| `rmapshaper` | Geometry simplification utilities |

## Repository structure

```
gautrain-midrand-station-map/
├── gautrain_midrand_map.R      # Main script (import → clean → map)
├── kml/
│   ├── station platform.kml
│   ├── Railway.kml
│   ├── parking.kml
│   ├── Path 1.kml
│   ├── Path 2.kml
│   ├── Path 3.kml
│   └── Path 4.kml
└── README.md
```

## Getting started

### Prerequisites

- R ≥ 4.0 (RStudio recommended)
- System libraries for `sf` (GDAL, GEOS, PROJ) — on Ubuntu/Debian:

  ```bash
  sudo apt-get install libgdal-dev libgeos-dev libproj-dev libudunits2-dev
  ```

### Installation

```r
install.packages(c("sf", "mapview", "leaflet", "tmap", "rmapshaper"))
```

### Run

1. Clone the repo and open the project folder in RStudio.
2. Update the `st_read()` paths to point at the `kml/` folder (relative paths recommended, e.g. `st_read("kml/Railway.kml")`).
3. Run the script — the interactive map opens in the Viewer pane; use **Export → Save as Web Page** (or `mapshot()`) to save a standalone HTML map.

## Possible improvements

- Use relative paths (or the `here` package) instead of absolute local paths for portability
- Combine the four paths into a single `sf` object with a `path_id` attribute and colour by attribute — one legend entry per path
- Add `layer.name` arguments to `mapview()` so layer-control labels are clean
- Export the composed map to standalone HTML with `mapview::mapshot()` for sharing (e.g. GitHub Pages)
- Digitise additional precinct features (bus/taxi rank, drop-off, station entrances) and buffer paths to assess walk coverage
- Reproject to a projected CRS (e.g. UTM 35S / Hartebeesthoek94 Lo29) if path lengths or platform/parking areas are to be measured
