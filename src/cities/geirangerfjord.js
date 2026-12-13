// Geirangerfjord, real: Google Photorealistic 3D Tiles. Crisp Nordic fjord afternoon: in down the narrow emerald channel
// past the Seven Sisters waterfall plunging 410 m off the north cliff and Skageflå farm perched high across the water,
// round the dramatic S-bend beneath Ørnesvingen's eagle overlook, and into Geiranger village climbing gently towards
// Flydalsjuvet and the snow-dusted peaks behind the portal. See new-york.js for what each field means.
// The origin is on the fjord water (sea level), so every `alt` is metres above the fjord.
export default {
  kind: 'tiles',
  lat: 62.1140, lon: 7.1150,   // Geirangerfjord mid-channel
  approxGroundM: 45,   // measured ground at the origin; used only if the live measurement fails
  duration: 64,
  look: {
    sky: { top: 0x2d5fa8, horizon: 0xdde8f2, bottom: 0xa2b6c4, haze: 0.42 },
    sun: { dir: [0.68, 0.28, -0.68], color: 0xffe4c4, disc: 0xfff0d8, size: 0.00038 },
    fog: { color: 0xcbd8e4, density: 0.00014 },
    tint: 0xf2f6ff, exposure: 1.0,
  },
  path: [
    [62.0930, 7.0740, 175],    // western fjord entrance, Seven Sisters cliff ahead on the left
    [62.0965, 7.0870, 165],
    [62.1035, 7.1010, 160],    // beside the Seven Sisters and Knivsflå
    [62.1135, 7.1155, 165],    // past Skageflå perched on the southern wall
    [62.1190, 7.1300, 175],    // curving north-east into the narrow S-bend
    [62.1195, 7.1435, 188],
    [62.1182, 7.1570, 200],    // beneath Ørnesvingen's sheer cliff
    [62.1145, 7.1710, 212],    // turning south-east into the inner fjord
    [62.1095, 7.1845, 232],
    [62.1035, 7.1965, 265],    // approaching Geiranger village at the head of the fjord
    [62.1010, 7.2070, 310],
    [62.0965, 7.2160, 355],    // the portal, Flydalsjuvet and alpine peaks ahead
  ],
  focus: [
    [0.08, 62.10710, 7.09420, 160],   // Seven Sisters waterfall
    [0.13, 62.10710, 7.09420, 160],
    [0.19, 62.11010, 7.12120, 240],   // Skageflå mountain farm
    [0.29, 62.11010, 7.12120, 240],
    [0.38, 62.12600, 7.16600, 480],   // Ørnesvingen cliff
    [0.58, 62.12600, 7.16600, 480],
    [0.65, 62.10190, 7.20720, 40],    // Geiranger village
    [0.78, 62.10190, 7.20720, 40],
  ],
};
