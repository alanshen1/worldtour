// Queenstown, real: Google Photorealistic 3D Tiles. Crisp Southern Alps afternoon: in over the turquoise glacial waters
// of Lake Wakatipu towards Queenstown Bay and Steamer Wharf, beneath the towering pine slope of Bob's Peak and the
// Skyline Gondola, curving round the conifer peninsula of Queenstown Gardens into Frankton Arm, and flying straight
// towards the jagged alpine wall of The Remarkables and the portal. See new-york.js for what each field means.
// The origin is on Lake Wakatipu (~310 m above sea level), so every `alt` is metres above the lake: Bob's Peak rises
// ~480 m above the lake on the left, and The Remarkables climb ~2000 m above the water ahead.
export default {
  kind: 'tiles',
  lat: -45.0355, lon: 168.6540,   // Lake Wakatipu off Queenstown Bay
  approxGroundM: 314,   // measured ground at the origin; used only if the live measurement fails
  duration: 62,
  look: {
    // Southern Hemisphere afternoon sun in the north-west (+x west, +z north)
    sky: { top: 0x2c6ec8, horizon: 0xdcebf6, bottom: 0xa2b8c8, haze: 0.36 },
    sun: { dir: [0.58, 0.42, 0.70], color: 0xfff0dc, disc: 0xfff6e8, size: 0.00036 },
    fog: { color: 0xd0dfea, density: 0.00012 },
    tint: 0xf4f8ff, exposure: 1.0,
  },
  path: [
    [-45.0475, 168.6388, 145],   // over Lake Wakatipu south-west of Queenstown Bay
    [-45.0440, 168.6435, 138],
    [-45.0400, 168.6488, 130],   // approaching Queenstown Bay, Bob's Peak rising ahead-left
    [-45.0362, 168.6535, 122],
    [-45.0338, 168.6578, 120],   // off Steamer Wharf and Queenstown waterfront
    [-45.0342, 168.6622, 126],   // curving east past the tip of Queenstown Gardens
    [-45.0364, 168.6662, 134],
    [-45.0384, 168.6705, 142],   // rounding the peninsula into Frankton Arm
    [-45.0380, 168.6752, 150],
    [-45.0358, 168.6805, 162],   // up the channel of Frankton Arm, Kelvin Heights on the right
    [-45.0334, 168.6865, 174],
    [-45.0315, 168.6930, 186],
    [-45.0300, 168.6998, 198],
    [-45.0288, 168.7065, 208],   // the portal over Frankton Arm, The Remarkables rising ahead
  ],
  focus: [
    [0.08, -45.03150, 168.66000, 35],     // Queenstown Bay and Steamer Wharf
    [0.22, -45.03150, 168.66000, 35],
    [0.26, -45.02700, 168.65300, 440],    // Bob's Peak and Skyline Gondola
    [0.33, -45.02700, 168.65300, 440],
    [0.36, -45.03700, 168.66450, 30],     // Queenstown Gardens peninsula
    [0.43, -45.03700, 168.66450, 30],
    [0.52, -45.05500, 168.79000, 1200],   // The Remarkables alpine ridge
    [0.78, -45.05500, 168.79000, 1200],
  ],
};
