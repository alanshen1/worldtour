// Yarlung Tsangpo Grand Canyon, real: Google Photorealistic 3D Tiles. Tibetan Plateau late-afternoon golden light
// illuminating the western snow face of 7782 m Mount Namcha Barwa: sweeping north-east along the Yarlung Tsangpo River
// past Suosong Village and climbing majestically into the deepest canyon on Earth between Namcha Barwa on the right and
// 7294 m Gyala Peri rising ahead-left to the portal.
// The origin is on the Yarlung Tsangpo River near Suosong (~2900 m ASL), so every `alt` is metres above the river:
// Namcha Barwa's summit rises ~+4880 m and Gyala Peri ~+4390 m above the water.
export default {
  kind: 'tiles',
  lat: 29.5950, lon: 94.9150,   // Yarlung Tsangpo River near Suosong Village (~2900 m ASL)
  approxGroundM: 3074,   // measured ground at the origin; used only if the live measurement fails
  duration: 68,
  look: {
    // Western afternoon sun lights Namcha Barwa's monumental western snow wall in gold
    sky: { top: 0x1e52a8, horizon: 0xf0d8be, bottom: 0xacbabf, haze: 0.36 },
    sun: { dir: [0.68, 0.30, -0.66], color: 0xffd8a8, disc: 0xffe8c6, size: 0.00038 },
    fog: { color: 0xd8d6d4, density: 0.00009 },
    tint: 0xfff3e4, exposure: 1.0,
  },
  path: [
    [29.5860, 94.9040, 920],    // above the braided Yarlung Tsangpo entering the gorge
    [29.5935, 94.9125, 980],
    [29.6015, 94.9210, 1060],   // past Suosong Village cliff, Namcha Barwa rising right
    [29.6095, 94.9295, 1150],
    [29.6180, 94.9380, 1260],   // into the deepening canyon walls
    [29.6265, 94.9465, 1380],
    [29.6350, 94.9545, 1500],   // between the 7000 m flanks of Namcha Barwa and Gyala Peri
    [29.6440, 94.9620, 1620],
    [29.6530, 94.9600, 1730],
    [29.6620, 94.9550, 1820],   // the portal entering the Great Bend, Gyala Peri ahead
  ],
  focus: [
    [0.08, 29.60000, 94.91000, 180],    // Suosong Village and the gorge entrance
    [0.17, 29.60000, 94.91000, 180],
    [0.24, 29.62920, 95.05580, 4200],   // Mount Namcha Barwa's 7782 m snow massif
    [0.58, 29.62920, 95.05580, 4200],
    [0.64, 29.81420, 94.96830, 3800],   // Mount Gyala Peri across the Great Bend
    [0.78, 29.81420, 94.96830, 3800],
  ],
};
