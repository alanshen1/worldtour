// Interlaken & Lauterbrunnen, real: Google Photorealistic 3D Tiles. Clear Bernese Oberland morning light: entering the
// dramatic U-shaped glacial valley from the Interlaken side, gliding past Lauterbrunnen's church and the 297 m curtain
// of Staubbach Falls between vertical limestone walls topped by Wengen and Mürren, then rising past Trümmelbach and
// Stechelberg toward the towering glacier wall of the Jungfrau and the portal.
// The origin is on Lauterbrunnen's valley floor (~800 m ASL), so every `alt` is metres above the valley: Wengen sits
// ~+475 m on the east shelf, Mürren ~+840 m on the west cliff, and the Jungfrau summit reaches ~+3360 m ahead.
export default {
  kind: 'tiles',
  lat: 46.5950, lon: 7.9075,   // Lauterbrunnen valley floor (~800 m ASL)
  approxGroundM: 865,   // measured ground at the origin; used only if the live measurement fails
  duration: 64,
  look: {
    // Crisp Alpine morning sun in the south-east (+x west, +z north)
    sky: { top: 0x2a68c4, horizon: 0xe2eef8, bottom: 0xaec2d0, haze: 0.38 },
    sun: { dir: [-0.45, 0.45, -0.77], color: 0xfff2e0, disc: 0xfff8ec, size: 0.00036 },
    fog: { color: 0xd0e0ec, density: 0.00012 },
    tint: 0xf4f8ff, exposure: 1.0,
  },
  path: [
    [46.6125, 7.9030, 255],    // northern valley mouth from Interlaken, cliffs closing in
    [46.6050, 7.9070, 246],
    [46.5975, 7.9084, 240],    // gliding over Lauterbrunnen village, Wengen high left
    [46.5900, 7.9090, 246],    // passing Staubbach Falls plunging off the right cliff
    [46.5825, 7.9096, 275],    // down the emerald U-shaped valley floor
    [46.5750, 7.9102, 330],    // past Trümmelbach Falls
    [46.5675, 7.9094, 415],    // climbing smoothly, Mürren perched high on the right wall
    [46.5605, 7.9068, 525],
    [46.5540, 7.9038, 650],    // rising above Stechelberg
    [46.5480, 7.9012, 775],    // the portal, Bernese Oberland glaciers towering ahead
  ],
  focus: [
    [0.08, 46.59000, 7.90560, 200],    // Staubbach Falls and Lauterbrunnen village
    [0.32, 46.59000, 7.90560, 200],
    [0.37, 46.56910, 7.91500, 160],    // Trümmelbach cliff wall
    [0.52, 46.56910, 7.91500, 160],
    [0.56, 46.55900, 7.89200, 840],    // Mürren on the western cliff shelf
    [0.66, 46.55900, 7.89200, 840],
    [0.70, 46.53700, 7.96300, 2900],   // Jungfrau snow massif
    [0.78, 46.53700, 7.96300, 2900],
  ],
};
