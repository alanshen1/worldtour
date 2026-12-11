// Grand Canyon, real: Google Photorealistic 3D Tiles. Warm Southwestern sunset gold: sweeping off the South Rim by
// Yavapai and Mather Point down into the mile-deep layered amphitheatre toward Phantom Ranch and the emerald Colorado
// River, curving east along the dark Inner Gorge beneath Zoroaster Temple's crimson pyramid, and climbing out toward
// Vishnu Temple and the painted mesas ahead of the portal. See new-york.js for what each field means.
// The origin is on the Colorado River near Phantom Ranch (~740 m ASL), so every `alt` is metres above the river:
// the South Rim sits ~+1400 m above it and Zoroaster Temple rises ~+1430 m on the north side.
export default {
  kind: 'tiles',
  lat: 36.1000, lon: -112.0940,   // Colorado River in the Inner Gorge (~740 m ASL)
  approxGroundM: 730,   // measured ground at the origin; used only if the live measurement fails
  duration: 66,
  look: {
    sky: { top: 0x2e64b4, horizon: 0xf4c496, bottom: 0xc29c7e, haze: 0.44 },
    sun: { dir: [0.80, 0.24, -0.55], color: 0xffc88c, disc: 0xffe0b4, size: 0.00042 },
    fog: { color: 0xdec2a8, density: 0.00010 },
    tint: 0xfff0dc, exposure: 1.02,
  },
  path: [
    [36.0680, -112.1090, 1500],   // just off the South Rim by Yavapai and Mather Point
    [36.0725, -112.1015, 1360],
    [36.0790, -112.0960, 1140],   // plunging smoothly over the stepped red sandstone cliffs
    [36.0865, -112.0928, 930],
    [36.0945, -112.0912, 770],    // approaching the Inner Gorge and Phantom Ranch
    [36.0998, -112.0850, 720],    // curving east above the Colorado River
    [36.1008, -112.0755, 760],
    [36.0990, -112.0650, 840],    // along the Inner Gorge, Zoroaster Temple towering left
    [36.0962, -112.0545, 940],
    [36.0938, -112.0435, 1040],
    [36.0918, -112.0325, 1120],   // the portal, Vishnu Temple and layered canyon walls ahead
  ],
  focus: [
    [0.08, 36.10000, -112.09200, 120],    // Inner Gorge and Colorado River below
    [0.28, 36.10000, -112.09200, 120],
    [0.34, 36.10610, -112.09470, 80],     // Phantom Ranch and Bright Angel Creek
    [0.46, 36.10610, -112.09470, 80],
    [0.52, 36.11000, -112.04300, 1300],   // Zoroaster Temple's crimson pyramid
    [0.68, 36.11000, -112.04300, 1300],
    [0.72, 36.08880, -111.93580, 1400],   // Vishnu Temple down the main canyon
    [0.78, 36.08880, -111.93580, 1400],
  ],
};
