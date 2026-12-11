// Lukla & Mount Everest, real: Google Photorealistic 3D Tiles. Thin stratospheric Himalayan morning light: following
// the Khumbu flight corridor from Gorak Shep and Kala Patthar over Everest Base Camp, soaring steadily up the crevassed
// Khumbu Icefall and Western Cwm between Nuptse and Everest's West Shoulder, right up beside the 8849 m black summit
// pyramid of Mount Everest and Lhotse to the portal. See new-york.js for what each field means.
// The origin sits on the flat Khumbu basin at Gorak Shep (~5180 m above sea level), so every `alt` is metres above it:
// Kala Patthar's top is ~+370 m, Base Camp ~+185 m, South Col ~+2725 m, Lhotse ~+3335 m, and Everest's summit ~+3670 m.
export default {
  kind: 'tiles',
  lat: 27.9810, lon: 86.8290,   // Gorak Shep / Khumbu Glacier basin (~5180 m ASL)
  approxGroundM: 5134,   // measured ground at the origin; used only if the live measurement fails
  duration: 68,
  look: {
    // Crisp high-altitude morning sun in the south-east (+x west, +z north)
    sky: { top: 0x163d8c, horizon: 0xdce8f4, bottom: 0x9cb0c4, haze: 0.34 },
    sun: { dir: [-0.58, 0.42, -0.69], color: 0xfff4e6, disc: 0xfffaf0, size: 0.00034 },
    fog: { color: 0xcfdce8, density: 0.00008 },
    tint: 0xf4f8ff, exposure: 1.0,
  },
  path: [
    [27.9825, 86.8320, 1050],   // above Gorak Shep and Kala Patthar (~6230 m ASL)
    [27.9885, 86.8425, 1220],
    [27.9945, 86.8535, 1440],   // approaching Everest Base Camp on the Khumbu Glacier
    [27.9955, 86.8645, 1740],   // curving over the Khumbu Icefall
    [27.9920, 86.8750, 2100],   // ascending the Western Cwm, Nuptse wall on the right
    [27.9875, 86.8850, 2480],
    [27.9835, 86.8950, 2850],   // climbing towards the Lhotse Face and South Col
    [27.9800, 86.9045, 3160],
    [27.9775, 86.9135, 3380],   // skimming beside the South Col, Everest's summit looming left
    [27.9755, 86.9220, 3500],   // the portal (~8680 m ASL), Everest and Lhotse ridges beside
  ],
  focus: [
    [0.08, 28.00720, 86.85940, 240],    // Everest Base Camp on the Khumbu Glacier
    [0.32, 28.00720, 86.85940, 240],
    [0.38, 27.98830, 86.92530, 3550],   // Mount Everest summit pyramid
    [0.71, 27.98830, 86.92530, 3550],
    [0.74, 27.96170, 86.93300, 3250],   // Lhotse summit wall
    [0.78, 27.96170, 86.93300, 3250],
  ],
};
