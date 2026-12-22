# World Tour

A flight you don't have to steer: the camera flies itself over a real city or natural wonder, and at the end of the route there is a portal with the next stop inside it. Fly through and keep going. The tour has 38 stops: 23 cities, plus seaside towns, fjords, canyons and high mountains.

New York → London → Sydney → Taipei → Tokyo → Rome → San Francisco → Paris → Honolulu → Melbourne → Auckland → Oslo → Barcelona → Washington, D.C. → Chicago → Fukuoka → Kyoto → Hong Kong → Cape Town → Rio de Janeiro → Vancouver → Budapest → Singapore → Monaco → Lisbon → Queenstown → Naples → Zürich → Geirangerfjord → Lofoten → Milford Sound → Lukla & Everest → Glen Canyon & Horseshoe Bend → Grand Canyon → Yarlung Tsangpo Grand Canyon → Interlaken & Lauterbrunnen → Zermatt & Matterhorn → Banff & Lake Louise → back to New York, round and round.

Inspired by Ethan Mollick's [Portals](https://github.com/emollick/ai-portals). This repository uses none of its code; it is a small engine written from scratch on the same idea.

- **Real cities and landscapes.** The default picture comes from [Google Photorealistic 3D Tiles](https://developers.google.com/maps/documentation/tile/3d-tiles) (models built from aerial photography). The camera flies along real streets, fjord waterways and valleys, all in daytime aerial imagery. From sea-level Monaco to the foot of Everest at over 5,000 m, the engine measures the starting height itself. Google has no 3D buildings in Beijing, Shanghai, Seoul, Moscow, Dubai, Istanbul or Kuala Lumpur, so the tour uses cities that are covered.
- **Two picture modes.** Besides the photorealistic aerial view there is a vector mode: real terrain and aerial imagery, plus buildings generated from OpenStreetMap footprints and hand-built landmark models. Press M to switch; see below.
- **Two worlds running at once.** The city on screen and the city behind the portal are both rendered live, so going through a portal has no cut and no fade.
- **A purely static site.** The only libraries are [three.js](https://threejs.org) and [3d-tiles-renderer](https://github.com/NASA-AMMOS/3DTilesRendererJS), both already in `vendor/`. Nothing to install or build.

## Running

You need [Node](https://nodejs.org) 18 or later, only to run a local static file server:

```
npm start
```

Then open http://localhost:8000 and enter an access token in the box that pops up (see the next section). If the port is taken, use another one: `PORT=8010 npm start` or `node tools/serve.mjs 8010`. This server makes the browser revalidate every file on each load, so after a `git pull` a page refresh shows the new version.

Any other static server works too (for example `python3 -m http.server`), or deploy straight to GitHub Pages: repository Settings → Pages → Deploy from a branch → `main` / root.

The page can't be viewed in the claude.ai preview: its security policy blocks requests to Google and Cesium.

## Access token

The city views need one of the two tokens below; the site asks for it in a box when it opens. It is stored only in this device's browser and never goes into the repository. You can also add `?key=...` to the URL.

**Cesium ion (recommended, free):** sign up for a free account with your email at [ion.cesium.com](https://ion.cesium.com); no credit card needed. Open the Access Tokens page and copy the default token (it starts with `eyJ`). Google Photorealistic 3D Tiles are included in an ion account; a free account gets 1,000 root-tile requests a month, for personal non-commercial use. Entering a city uses about one. Works with both picture modes.

**Google Map Tiles API key:** in the Google Cloud Console, enable the Map Tiles API and billing, create a key (it starts with `AIza`), and under "Application restrictions" allow only your own site. Google bills by request with a monthly free allowance; see Google's current pricing. Works with the photorealistic mode only.

The picture shows attributions for Google and the data providers. The terms of use require them; please don't remove them.

## Controls

| Key | Action |
|---|---|
| Space | Pause |
| → | Skip ahead to the next portal |
| I or C | City list; click a city to fly there. Esc closes it |
| M | Switch picture mode: photorealistic / vector |
| S | Sound on/off (off by default) |
| F | Fullscreen |

Move the mouse and buttons for the same actions, plus a speed slider, appear at the bottom of the screen.

## Picture modes

**Photorealistic** (default): Google Photorealistic 3D Tiles. Buildings, bridges and trees are all modeled from aerial photos; this is the most lifelike. During fast low-altitude flight the high-detail tiles sometimes can't load in time, and nearby areas are briefly blurry.

**Vector** (needs a Cesium ion token): Cesium World Terrain + Bing aerial imagery + OpenStreetMap building footprints. Shaders draw glass curtain walls and stone facades on the buildings, with clean edges and real-time shadows. These landmarks are replaced by hand-built models:

| City | Landmarks |
|---|---|
| New York | Statue of Liberty, One World Trade Center, Brooklyn Bridge, Empire State Building |
| Taipei | Taipei 101, Chiang Kai-shek Memorial Hall |
| Tokyo | Tokyo Tower, Rainbow Bridge |
| Paris | Eiffel Tower, Louvre Pyramid |
| Sydney | Opera House, Harbour Bridge |

Other places have only terrain, imagery and OSM buildings in vector mode; fjords, canyons and mountains have almost no buildings, so what you see is the terrain itself. If a city's vector data fails to load, it falls back to the photorealistic mode automatically.

The browser remembers the mode once you've picked one. To use your own landmark models, put `.glb` files in `assets/landmarks/` and register them as described in `assets/landmarks/manifest.json`.

## URL parameters

Parameters go before the `#`, for example `http://localhost:8000/?debug#taipei`.

| Form | Effect |
|---|---|
| `#tokyo` or `?city=tokyo` | Start from a given city (city ids are in `src/cities/index.js`) |
| `?next=<id>` | Put a given city behind the first portal, to check one particular portal crossing |
| `?key=...` | Access token, same as entering it in the box |
| `?mode=google` / `?mode=osm` | Choose the picture mode |
| `?debug` | Show performance readings at the top left: frame time, per-frame time by part, pending tiles, cache use. Click the readout to copy the last 60 seconds of data |
| `?cache=<MB>` | Tile cache limit, 128–4096. Without it, a size is chosen from the machine's memory. When the cache is full, new tiles are refused and the picture stays blurry |
| `?imagery=<15..21>` | Deepest aerial-imagery level in vector mode, default 19. Lower it if gray "no imagery" squares appear on the ground |

## Layout

```
index.html                the page
src/main.js               engine: flight, portals, picture modes, post-processing, UI
src/tiles.js              photorealistic mode: loading Google 3D tiles, lat/lon conversion, cache and load queue, roof clearance
src/osm.js                vector mode: terrain, aerial imagery, OSM buildings and facade shaders
src/landmarks.js          vector-mode landmark models, and loading of external .glb models
src/perf.js               ?debug performance readout
src/kit.js                shared building blocks: sky, fog, materials and basic shapes
src/cities/index.js       city list and order
src/cities/*.js           one file per place: real lat/lon flight path and points of interest
src/ui.css                styles
assets/landmarks/         custom landmark models and their registry
vendor/three              three.js with its GLTF and Draco loaders
vendor/3d-tiles-renderer  3D tiles rendering library
tools/serve.mjs           local static server
tools/shot.mjs            takes screenshots along a city's flight, for checking it
HANDOFF.md, handoff/      development notes and per-city flight-path notes
```

## How it works

**A city** is one file in `src/cities` that exports `{ kind: 'tiles', lat, lon, path, focus, duration, look }`. `path` is the sequence of `[latitude, longitude, height above ground]` points the camera passes through, `focus` lists the landmarks to turn and look at along the way, and `look` sets the sky, fog and color grading. See `src/cities/new-york.js` for an example. Both picture modes share the same flight path.

**Starting height.** `lat`/`lon` is the starting point, and every height in the path is in meters relative to the ground there. On load, the engine measures the ground height once above the starting point. When the start is on a plateau or in a mountain valley (above 750 m), it first climbs above Everest to find the terrain, then comes closer and measures again. If the measurement fails (the network is too slow, or the page is in the background and the browser throttles its timers), the city file's `approxGroundM` is used instead. The same happens when tiles are still missing and the reading is more than 25 m away from `approxGroundM`: a coarse tile can be hundreds of meters off. Where the vector mode's terrain stands at a different height, `approxGroundOsmM` gives that mode its own value. Without `approxGroundM`, height 0 is assumed: fine for coastal cities, but in the mountains it puts the whole path underground, so every place whose start is clearly above sea level must set it.

**Roof clearance.** The heights of real buildings and mountains can't be known exactly in advance, so about every 20 m of flight the camera measures the height below it and ahead, and lifts smoothly when it gets too close. Near the portal (86%–95% of the flight) the lift is gradually taken back, so the last stretch of the path must clear the terrain on its own. Because the measurement points straight down, the camera can't fly under bridges or overhangs.

**The portal** stands at the end of the flight path. Every frame, a second camera first draws the next city over the whole screen; then the depth is cleared and the current city is drawn. The portal's disc writes depth but no color, so it "cuts" a hole in the current city through which the next city shows. The second camera's position is the camera's position relative to the portal, mapped onto the next city's entrance, so at the moment the camera passes through the disc the two pictures line up exactly and the scene can simply switch.

**Loading.** About 12 seconds after entering a city, the next one starts loading; skipping ahead or picking a city starts it right away. If the next city isn't ready when the camera reaches the portal, the flight slows down to wait. The tile cache size is chosen from the machine's memory, and costly work such as unloading a city or warming up shaders is spread over several frames to reduce stutter. When the machine can't keep up (average frame time above 30 ms for 1.5 s straight), the render pixel ratio drops step by step, down to 0.6; at 0.75 or below, the sun stops casting shadows. Once the frame rate recovers the resolution slowly climbs back, but shadows stay off for the rest of the visit.

## Adding a city

1. Write `src/cities/<id>.js` modeled on `src/cities/new-york.js`. First make sure Google has 3D buildings there; a city without coverage shows only flat satellite imagery.
   - Put the starting point over open water or a valley floor, not on a slope, or every height will come out too high. For fjords and canyons, lay the waypoints along the centerline of the waterway or valley floor, not from memory.
   - If the start is above sea level, set `approxGroundM`: use the `ground=` value from the screenshot output below.
2. Add a line to the list in `src/cities/index.js`.
3. Check it with screenshots along the flight: `node tools/shot.mjs <id> shots --overview` writes images into `shots/`. Needs Playwright and Chromium (`npm i -D playwright && npx playwright install chromium`) and access to the tile service.
   - By default it takes one frame at 2%, 20%, 40%, 60%, 80% and 95% of the flight. Use `--t 0.1,0.5` to choose positions and `--size 1920x1080` to change the size (default 1280x720).
   - These are the plain frames used to lay out a path (60° wide lens, raw path heights, no post-processing). `lift=` in the output is how many meters the camera was raised to clear roofs or mountains; a large value means that part of the path is too low. `ground=` is the measured ground height at the start.
   - Remember to shoot the end of the path (e.g. `--t 0.97`): there is no automatic lift there, `lift=` is always 0, and a path that runs into a mountain only shows in the picture.
   - Add `--live` for what visitors see (46° lens, lifted path, roof clearance, post-processing sharpening); use it to sign off changes to how the flight looks.
   - Add `--mode osm` to shoot vector mode (needs a Cesium ion token). If the city fell back to photorealistic mode, the screenshot reports `[wrong mode]` and exits non-zero.
   - Add `--next <id>` to check the next city inside the portal.

## License

three.js and 3d-tiles-renderer are under their own licenses; see `vendor/three/LICENSE` and `vendor/3d-tiles-renderer/LICENSE`. 3D tile content belongs to Google and its data providers and is used under the Google Maps Platform terms. Vector-mode terrain, aerial imagery and building data come from Cesium ion, Bing Maps and OpenStreetMap contributors, used under their respective terms.
