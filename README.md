# Crate — Vinyl Digger

A 1970s record crate: flip through sleeves, read liner notes, queue sides, and build a session playlist.

## Screenshots

### Homepage
![Homepage](./assets/screenshots/homepage.png)

### Mobile view
![Mobile view](./assets/screenshots/mobile.png)

## Live Demo
https://ayo-2010.github.io/crate/

## Features
- 12 curated records with full tracklists (A/B/C/D sides)
- Double-sided sleeve flip animation (cover ↔ liner notes)
- Queue sides for a session playlist with running time
- Shuffle crate order / reset to factory
- Keyboard navigation: ← → dig, Space/Enter flip, A/B/C/D queue side
- Data persists in localStorage
- Responsive down to 390px
- Respects `prefers-reduced-motion`

## Controls
- **Click sleeve** — flip to liner notes
- **← / → buttons or keys** — previous/next record
- **A / B / C / D keys** — queue that side
- **Shuffle** — randomize crate order
- **Reset** — restore original order
- **Queue panel** — remove sides, see total time, play session
- **Clear queue** — empty the session

## Design Notes
- Palette: dark room `#1a1612`, warm panel `#28221c`, gold accent `#d4a843`, vinyl `#0d0c0a`, sleeve `#f5efe6`
- Fonts: IBM Plex Sans (UI), Space Mono (mono/tracklists)
- Flip: CSS 3D transform with perspective, 550ms cubic-bezier
- Records: hand-picked 1970s–80s classics with accurate track times

## Local Storage Keys
- `crate.crate.v1` — array of record objects (order)
- `crate.queue.v1` — array of `{recordId, side}` queued sides
- `crate.pos.v1` — current crate index (number)

## Record Data Schema
```json
{
  "id": "rec-01",
  "title": "Songs in the Key of Life",
  "artist": "Stevie Wonder",
  "year": 1976,
  "label": "Tamla",
  "genre": "Soul / Funk",
  "art": "linear-gradient(...)",
  "sides": [
    { "side": "A", "tracks": [{ "title": "...", "time": "3:52" }, ...] },
    { "side": "B", "tracks": [...] },
    { "side": "C", "tracks": [...] },
    { "side": "D", "tracks": [...] }
  ]
}
```

## Browser Support
Modern browsers with CSS Grid, Custom Properties, CSS 3D Transforms.

## License
MIT