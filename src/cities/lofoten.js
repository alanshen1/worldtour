// Lofoten Islands, real: Google Photorealistic 3D Tiles. Low Arctic golden light: in off Vestfjorden past the red
// fisherman cabins of Hamnøy and yellow rorbuer of Sakrisøy, gliding past Reine village under the sheer granite face
// of Reinebringen and turning into Reinefjorden beside the razor pyramid of Olstinden to the portal.
// The origin is on the water of Reinefjorden (sea level), so every `alt` is metres above the Arctic sea.
export default {
  kind: 'tiles',
  lat: 67.9375, lon: 13.1050,   // Reinefjorden water between Reine and Hamnøy
  approxGroundM: 39,   // measured ground at the origin; used only if the live measurement fails
  duration: 62,
  look: {
    // High-latitude low golden sun in the south-west (+x west, +z north)
    sky: { top: 0x284e90, horizon: 0xf2c8a2, bottom: 0x9ca4b4, haze: 0.48 },
    sun: { dir: [0.80, 0.16, -0.58], color: 0xffcca0, disc: 0xffe2be, size: 0.00044 },
    fog: { color: 0xd0d4dc, density: 0.00014 },
    tint: 0xf8f0ea, exposure: 1.0,
  },
  path: [
    [67.9535, 13.1620, 115],   // over Vestfjorden north-east of Hamnøy
    [67.9495, 13.1465, 105],
    [67.9452, 13.1320, 95],    // past Hamnøy's red cabins and stone bridge
    [67.9406, 13.1160, 92],    // past Sakrisøy's islets
    [67.9362, 13.1000, 95],    // gliding beside Reine village
    [67.9350, 13.0845, 112],   // entering Reinefjorden, Reinebringen towering on the left
    [67.9385, 13.0715, 140],   // curving north-west into the granite amphitheatre
    [67.9448, 13.0615, 168],
    [67.9516, 13.0528, 192],   // Olstinden's pyramid rising sheer on the right
    [67.9584, 13.0445, 212],
    [67.9650, 13.0370, 222],   // the portal over the inner fjord, jagged Arctic peaks ahead
  ],
  focus: [
    [0.08, 67.94580, 13.13300, 35],    // Hamnøy red cabins
    [0.18, 67.94580, 13.13300, 35],
    [0.24, 67.93250, 13.08950, 35],    // Reine village
    [0.44, 67.93250, 13.08950, 35],
    [0.49, 67.92880, 13.05380, 480],   // Reinebringen peak
    [0.58, 67.92880, 13.05380, 480],
    [0.64, 67.95650, 13.07690, 540],   // Olstinden granite pyramid
    [0.78, 67.95650, 13.07690, 540],
  ],
};
