// Milford Sound, real: Google Photorealistic 3D Tiles. Fiordland sunlit mist: from the head of the fiord near Bowen
// Falls straight down the dark mirror channel past the 1683 m knife-edge wall of Mitre Peak rising sheer from the sea,
// past Stirling Falls plunging off the northern cliff, and out towards Dale Point and the Tasman Sea portal.
// The origin is on Milford Sound's water (sea level), so every `alt` is metres above the fiord.
export default {
  kind: 'tiles',
  lat: -44.6430, lon: 167.8985,   // Milford Sound mid-channel
  approxGroundM: 2,   // measured ground at the origin; used only if the live measurement fails
  approxGroundOsmM: 240,   // the same in vector mode, where Cesium's terrain stands far above the water
  duration: 66,
  look: {
    // Southern Hemisphere afternoon sun in the north-west (+x west, +z north)
    sky: { top: 0x265ca6, horizon: 0xd6e6f0, bottom: 0x9ab2c0, haze: 0.42 },
    sun: { dir: [0.55, 0.36, 0.75], color: 0xffe8cc, disc: 0xfff2de, size: 0.00038 },
    fog: { color: 0xc2d4de, density: 0.00014 },
    tint: 0xf0f6ff, exposure: 1.0,
  },
  path: [
    [-44.6640, 167.9120, 160],   // head of Milford Sound near Bowen Falls, Mitre Peak ahead
    [-44.6500, 167.9055, 152],
    [-44.6430, 167.8985, 148],   // down the deep mirror channel
    [-44.6370, 167.8910, 152],   // approaching Copper Point and Harrison Cove
    [-44.6320, 167.8830, 162],   // passing beneath Mitre Peak's sheer 1683 m face on the left
    [-44.6255, 167.8745, 172],
    [-44.6180, 167.8650, 180],   // Stirling Falls plunging off the right cliff
    [-44.6115, 167.8545, 188],
    [-44.6085, 167.8435, 190],   // widening towards the outer fiord
    [-44.6055, 167.8320, 188],   // the portal past Dale Point, open Tasman Sea ahead
  ],
  focus: [
    [0.08, -44.63250, 167.85610, 900],    // Mitre Peak rising dead ahead
    [0.28, -44.63250, 167.85610, 900],
    [0.34, -44.63250, 167.85610, 1280],   // looking up Mitre Peak's vertical summit ridge
    [0.54, -44.63250, 167.85610, 1280],
    [0.58, -44.60920, 167.87120, 160],    // Stirling Falls on the north wall
    [0.64, -44.60920, 167.87120, 160],
    [0.70, -44.60000, 167.81600, 260],    // Dale Point and the Tasman Sea mouth
    [0.78, -44.60000, 167.81600, 260],
  ],
};
