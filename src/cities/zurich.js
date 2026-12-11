// Zürich, real: Google Photorealistic 3D Tiles. Clear Alpine morning light: north across turquoise Lake Zurich past
// Opernhaus and Quaibrücke into the Limmat corridor, straight between Grossmünster's twin domed towers and
// Fraumünster's slender spire, past Lindenhof and the Landesmuseum, curving up over ETH Zürich's Polyterrasse for a
// panoramic view over the red-roofed Altstadt, and back out over Lake Zurich towards the Alps and the portal.
// The origin is on Lake Zurich (~406 m above sea level), so every `alt` is metres above the lake and Limmat:
// Grossmünster's twin towers rise ~77 m above the lake and ETH Zürich's terrace sits ~45 m up.
export default {
  kind: 'tiles',
  lat: 47.3650, lon: 8.5428,   // Lake Zurich just south of Quaibrücke
  approxGroundM: 452,   // measured ground at the origin; used only if the live measurement fails
  duration: 60,
  look: {
    // Crisp morning sun in the south-east (+x west, +z north)
    sky: { top: 0x356cb8, horizon: 0xe6eef6, bottom: 0xb6c4d0, haze: 0.4 },
    sun: { dir: [-0.62, 0.38, -0.68], color: 0xfff0dc, disc: 0xfff6e8, size: 0.00036 },
    fog: { color: 0xd4dfe8, density: 0.00014 },
    tint: 0xf4f7ff, exposure: 1.0,
  },
  path: [
    [47.3540, 8.5446, 82],     // over Lake Zurich, the Old Town spires lining up ahead
    [47.3585, 8.5438, 76],
    [47.3632, 8.5432, 72],     // past Opernhaus on the right and Bürkliplatz on the left
    [47.3670, 8.5428, 76],     // over Quaibrücke into the Limmat
    [47.3702, 8.5426, 90],     // up the Limmat between Grossmünster and Fraumünster
    [47.3736, 8.5424, 98],     // past St. Peter, Rathaus and Lindenhof
    [47.3770, 8.5422, 108],    // approaching Central, Zürich HB and the Landesmuseum
    [47.3798, 8.5432, 126],    // curving east round the Landesmuseum
    [47.3812, 8.5462, 142],
    [47.3802, 8.5494, 150],    // climbing above ETH Zürich
    [47.3765, 8.5504, 148],    // along the university ridge overlooking the Altstadt
    [47.3716, 8.5496, 130],    // gliding south above Oberdorf
    [47.3668, 8.5478, 106],    // past Opernhaus back towards the lake
    [47.3622, 8.5464, 90],
    [47.3578, 8.5462, 84],     // out over open Lake Zurich
    [47.3534, 8.5466, 80],     // the portal, Lake Zurich and the Alpine horizon ahead
  ],
  focus: [
    [0.08, 47.37000, 8.54300, 55],    // Quaibrücke and the Old Town spires
    [0.18, 47.37000, 8.54300, 55],
    [0.21, 47.37010, 8.54400, 68],    // Grossmünster twin towers
    [0.28, 47.37010, 8.54400, 68],
    [0.30, 47.37300, 8.54120, 45],    // St. Peter and Lindenhof on the left bank
    [0.36, 47.37300, 8.54120, 45],
    [0.39, 47.37920, 8.53970, 35],    // Landesmuseum and Zürich HB
    [0.45, 47.37920, 8.53970, 35],
    [0.52, 47.37640, 8.54780, 82],    // ETH Zürich and Polyterrasse
    [0.60, 47.37640, 8.54780, 82],
    [0.66, 47.36500, 8.54690, 35],    // Opernhaus and Lake Zurich
    [0.78, 47.36500, 8.54690, 35],
  ],
};
