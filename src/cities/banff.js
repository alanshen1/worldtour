// Banff & Lake Louise, real: Google Photorealistic 3D Tiles. Crisp Canadian Rockies morning sun: gliding out of the
// spruce-clad Bow Valley past Fairmont Chateau Lake Louise, skimming straight down the turquoise glacial mirror of Lake
// Louise between forested alpine slopes, and climbing smoothly up the Plain of Six Glaciers toward the hanging Victoria
// Glacier and the 3464 m snowy wall of Mount Victoria ahead of the portal.
// The origin is on Lake Louise's water (~1731 m ASL), so every `alt` is metres above the lake: Fairmont Chateau sits
// ~+32 m on the northeast shore and Mount Victoria rises ~+1733 m straight ahead.
export default {
  kind: 'tiles',
  lat: 51.4117, lon: -116.2281,   // Lake Louise water surface (~1731 m ASL)
  approxGroundM: 1753,   // measured ground at the origin; used only if the live measurement fails
  duration: 62,
  look: {
    // Crisp Rockies morning sun in the south-east (+x west, +z north)
    sky: { top: 0x2464bc, horizon: 0xdcebf6, bottom: 0xa2b8c8, haze: 0.36 },
    sun: { dir: [-0.58, 0.40, -0.71], color: 0xfff2e0, disc: 0xfff8ec, size: 0.00036 },
    fog: { color: 0xccdde8, density: 0.00011 },
    tint: 0xf2f8ff, exposure: 1.0,
  },
  path: [
    [51.4290, -116.1950, 290],   // over the Bow Valley forests approaching Lake Louise
    [51.4235, -116.2055, 220],
    [51.4182, -116.2160, 165],   // past Fairmont Chateau Lake Louise on the shoreline
    [51.4128, -116.2260, 145],   // skimming straight down the turquoise waters of Lake Louise
    [51.4075, -116.2358, 165],
    [51.4025, -116.2452, 235],   // over the western head of the lake into the glacial cirque
    [51.3978, -116.2540, 365],   // rising up the Plain of Six Glaciers valley
    [51.3935, -116.2620, 540],
    [51.3895, -116.2695, 740],   // above the lower Victoria Glacier
    [51.3860, -116.2765, 920],   // the portal, Mount Victoria's snowy cliff wall towering ahead
  ],
  focus: [
    [0.08, 51.41780, -116.21720, 55],     // Fairmont Chateau Lake Louise
    [0.24, 51.41780, -116.21720, 55],
    [0.28, 51.41170, -116.22810, 20],     // Lake Louise turquoise mirror
    [0.37, 51.41170, -116.22810, 20],
    [0.44, 51.37690, -116.30670, 1450],   // Mount Victoria and Victoria Glacier
    [0.78, 51.37690, -116.30670, 1450],
  ],
};
