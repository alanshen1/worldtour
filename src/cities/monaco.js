// Monaco, real: Google Photorealistic 3D Tiles. A sunlit Riviera afternoon: in over the Mediterranean past Fontvieille
// and the sheer cliff of the Oceanographic Museum, round Le Rocher and the Prince's Palace into superyacht-filled
// Port Hercule, along the waterfront below the Casino de Monte-Carlo and Larvotto Beach with Tour Odéon rising inland,
// then out over the turquoise sea towards Cap Martin and the portal. See new-york.js for what each field means.
// The origin is on the water of Port Hercule (sea level), so every `alt` is roughly metres above the sea: Le Rocher's
// cliff top is ~62 m, the Casino plateau ~50 m, and Tour Odéon's top ~210 m inland.
export default {
  kind: 'tiles',
  lat: 43.7360, lon: 7.4250,   // the water of Port Hercule
  approxGroundM: 49,   // measured ground at the origin; used only if the live measurement fails
  duration: 58,
  look: {
    sky: { top: 0x2d74c4, horizon: 0xf4dec0, bottom: 0xc2ccd4, haze: 0.42 },
    sun: { dir: [0.68, 0.38, -0.62], color: 0xffd8aa, disc: 0xffe8c6, size: 0.00038 },
    fog: { color: 0xdce4ea, density: 0.00014 },
    tint: 0xfff3e6, exposure: 1.0,
  },
  path: [
    [43.7195, 7.4125, 95],     // over the Mediterranean south-west of Fontvieille, heading north-east
    [43.7225, 7.4165, 95],
    [43.7260, 7.4212, 108],    // approaching Le Rocher and the Oceanographic Museum cliff
    [43.7294, 7.4258, 114],    // off the Oceanographic Museum
    [43.7326, 7.4278, 104],    // rounding Le Rocher into Port Hercule
    [43.7356, 7.4276, 88],     // across the mouth of Port Hercule, superyachts on the left
    [43.7380, 7.4292, 98],     // turning east past the Monte-Carlo amphitheatre
    [43.7402, 7.4322, 115],    // along the waterfront below the Casino de Monte-Carlo
    [43.7426, 7.4352, 122],    // off the Grimaldi Forum and Mareterra
    [43.7452, 7.4384, 125],    // along Larvotto Beach, Tour Odéon inland to the left
    [43.7476, 7.4418, 120],
    [43.7492, 7.4458, 112],    // curving east off Monte-Carlo Beach
    [43.7498, 7.4502, 108],
    [43.7500, 7.4545, 105],    // the portal, Cap Martin and the Riviera coast ahead
  ],
  focus: [
    [0.08, 43.73110, 7.42030, 72],    // Prince's Palace atop Le Rocher
    [0.21, 43.73110, 7.42030, 72],
    [0.24, 43.73080, 7.42530, 68],    // Oceanographic Museum on the sea cliff
    [0.32, 43.73080, 7.42530, 68],
    [0.36, 43.73550, 7.42350, 20],    // Port Hercule harbour
    [0.44, 43.73550, 7.42350, 20],
    [0.47, 43.73940, 7.42890, 65],    // Casino de Monte-Carlo
    [0.54, 43.73940, 7.42890, 65],
    [0.59, 43.74800, 7.43070, 155],   // Tour Odéon and Larvotto
    [0.71, 43.74800, 7.43070, 155],
    [0.74, 43.75100, 7.45600, 30],    // Monte-Carlo Beach and Cap Martin ahead
    [0.78, 43.75100, 7.45600, 30],
  ],
};
