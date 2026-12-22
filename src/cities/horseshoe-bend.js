// Glen Canyon & Horseshoe Bend, real: Google Photorealistic 3D Tiles. Glowing Arizona late-afternoon light: swooping
// over the red Navajo sandstone rim above Horseshoe Bend's 270-degree emerald river loop, gliding north along the sheer
// crimson walls of Glen Canyon, crossing high over Glen Canyon Dam and its steel-arch bridge, and emerging across the
// sapphire waters and red buttes of Lake Powell to the portal.
// The origin is on the Colorado River inside Horseshoe Bend (~960 m ASL), so every `alt` is metres above the river:
// the canyon rim sits ~+320 m up and Glen Canyon Dam's crest is ~+172 m above the river.
export default {
  kind: 'tiles',
  lat: 36.8790, lon: -111.5150,   // Colorado River inside Horseshoe Bend (~960 m ASL)
  approxGroundM: 931,   // measured ground at the origin; used only if the live measurement fails
  duration: 66,
  look: {
    sky: { top: 0x2a66ba, horizon: 0xf5caa0, bottom: 0xc8a484, haze: 0.44 },
    sun: { dir: [0.76, 0.28, -0.58], color: 0xffce96, disc: 0xffe4bc, size: 0.0004 },
    fog: { color: 0xe2c4a6, density: 0.00012 },
    tint: 0xfff0dc, exposure: 1.02,
  },
  path: [
    [36.8725, -111.5130, 430],   // above the Navajo sandstone plateau south of Horseshoe Bend
    [36.8768, -111.5110, 410],
    [36.8812, -111.5112, 390],   // past the Horseshoe Bend rim, looking down into the loop
    [36.8870, -111.5122, 368],   // following the red canyon corridor north
    [36.8942, -111.5092, 345],
    [36.9022, -111.5042, 355],   // Glen Canyon's sheer sandstone walls (30-40 m higher than before: at the rim's height the
                                 // flight skimmed the plateau 10 m up while its tiles loaded, a blur of near ground)
    [36.9108, -111.4988, 350],
    [36.9195, -111.4932, 348],
    [36.9280, -111.4882, 345],   // approaching Glen Canyon Bridge and Dam
    [36.9358, -111.4846, 345],   // over Glen Canyon Dam
    [36.9432, -111.4822, 340],   // out over Lake Powell's turquoise bays and red mesas
    [36.9500, -111.4808, 335],   // the portal over Lake Powell
  ],
  focus: [
    [0.08, 36.87900, -111.51500, 20],    // Horseshoe Bend's crimson rock core & river loop
    [0.14, 36.87900, -111.51500, 20],
    [0.24, 36.90500, -111.50200, 60],    // Glen Canyon river corridor ahead
    [0.44, 36.90500, -111.50200, 60],
    [0.54, 36.93750, -111.48440, 150],   // Glen Canyon Dam and Bridge
    [0.78, 36.93750, -111.48440, 150],
  ],
};
