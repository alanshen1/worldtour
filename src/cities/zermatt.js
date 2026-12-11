// Zermatt & Matterhorn, real: Google Photorealistic 3D Tiles. Crisp Valais Alps morning gold illuminating the iconic
// East Face: gliding over Zermatt's timber chalets straight up the Mattertal valley, climbing steadily alongside the
// soaring Hörnli Ridge and East Face of the 4478 m Matterhorn, then curving south-east above the gleaming Theodul
// Glacier towards Klein Matterhorn and the portal. See new-york.js for what each field means.
// The origin is on Zermatt's valley floor (~1608 m ASL), so every `alt` is metres above Zermatt: Gornergrat sits
// ~+1525 m on the left, Klein Matterhorn ~+2275 m ahead-left, and the Matterhorn summit reaches ~+2870 m.
export default {
  kind: 'tiles',
  lat: 46.0207, lon: 7.7491,   // Zermatt valley floor (~1608 m ASL)
  approxGroundM: 1655,   // measured ground at the origin; used only if the live measurement fails
  duration: 68,
  look: {
    // Crisp SE morning sun hits the Matterhorn's East Face directly
    sky: { top: 0x1e56b4, horizon: 0xe4eef8, bottom: 0xaabed0, haze: 0.36 },
    sun: { dir: [-0.66, 0.36, -0.66], color: 0xfff0dc, disc: 0xfff8ec, size: 0.00036 },
    fog: { color: 0xd0deec, density: 0.00010 },
    tint: 0xf6f8ff, exposure: 1.0,
  },
  path: [
    [46.0260, 7.7535, 320],    // above Zermatt village, Matterhorn commanding the skyline
    [46.0190, 7.7470, 380],
    [46.0115, 7.7385, 560],    // up the valley towards Furi
    [46.0040, 7.7285, 820],
    [45.9970, 7.7175, 1140],   // climbing above the tree line towards Hörnli Ridge
    [45.9905, 7.7060, 1480],
    [45.9845, 7.6950, 1820],   // soaring right beside the sheer East Face of the Matterhorn
    [45.9785, 7.6880, 2120],
    [45.9718, 7.6875, 2340],   // curving south-east above the Theodul Glacier
    [45.9658, 7.6935, 2450],
    [45.9610, 7.7020, 2500],   // the portal over Theodul Glacier, Klein Matterhorn ahead
  ],
  focus: [
    [0.08, 46.01200, 7.74200, 120],    // Zermatt valley chalets ahead
    [0.15, 46.01200, 7.74200, 120],
    [0.20, 45.97640, 7.65860, 2550],   // Matterhorn's pyramid and East Face
    [0.68, 45.97640, 7.65860, 2550],
    [0.72, 45.93830, 7.72970, 2200],   // Klein Matterhorn across the glacier
    [0.78, 45.93830, 7.72970, 2200],
  ],
};
