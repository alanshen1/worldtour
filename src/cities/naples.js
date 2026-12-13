// Naples, real: Google Photorealistic 3D Tiles. Warm Tyrrhenian afternoon: in along the Lungomare waterfront past
// Castel dell'Ovo jutting into the Bay of Naples, north beside Piazza del Plebiscito and medieval Castel Nuovo,
// climbing smoothly up Vomero hill to star-shaped Castel Sant'Elmo and Certosa di San Martino, then sweeping back down
// across the dense terracotta roofs of the historic center and out over the bay with Mount Vesuvius rising dead ahead.
// The origin is on the Bay of Naples off Castel dell'Ovo (sea level), so every `alt` is metres above the sea: Vomero
// and Castel Sant'Elmo sit ~250 m up, and Mount Vesuvius rises to 1281 m across the bay.
export default {
  kind: 'tiles',
  lat: 40.8255, lon: 14.2495,   // the Bay of Naples just south of Castel dell'Ovo
  approxGroundM: 48,   // measured ground at the origin; used only if the live measurement fails
  duration: 64,
  look: {
    sky: { top: 0x3b72bc, horizon: 0xf4d5a6, bottom: 0xc8b296, haze: 0.46 },
    sun: { dir: [0.68, 0.34, -0.64], color: 0xffd29a, disc: 0xffe4bc, size: 0.0004 },
    fog: { color: 0xe2ccb0, density: 0.00016 },
    tint: 0xfff1de, exposure: 1.02,
  },
  path: [
    [40.8225, 14.2345, 95],    // over the Bay of Naples off Lungomare Caracciolo
    [40.8240, 14.2400, 90],
    [40.8256, 14.2458, 86],    // approaching Castel dell'Ovo on Megaride islet
    [40.8275, 14.2502, 92],    // rounding the fortress into Santa Lucia harbour
    [40.8308, 14.2520, 108],
    [40.8348, 14.2520, 125],   // beside Piazza del Plebiscito and the Royal Palace
    [40.8384, 14.2500, 168],   // past Castel Nuovo and Galleria Umberto I, climbing inland
    [40.8414, 14.2465, 232],   // rising over the Spanish Quarter towards Vomero
    [40.8442, 14.2432, 295],   // past Certosa di San Martino and Castel Sant'Elmo
    [40.8468, 14.2435, 312],   // above the hilltop fortress, curving east
    [40.8482, 14.2468, 296],
    [40.8470, 14.2515, 250],   // sweeping down over the Centro Storico
    [40.8442, 14.2564, 192],
    [40.8406, 14.2612, 148],   // descending towards the harbour
    [40.8372, 14.2660, 122],   // out over the Bay of Naples
    [40.8355, 14.2714, 110],
    [40.8344, 14.2770, 105],   // the portal, Mount Vesuvius rising straight ahead across the bay
  ],
  focus: [
    [0.08, 40.82790, 14.24800, 32],    // Castel dell'Ovo
    [0.18, 40.82790, 14.24800, 32],
    [0.23, 40.83590, 14.24850, 48],    // Piazza del Plebiscito
    [0.31, 40.83590, 14.24850, 48],
    [0.33, 40.83840, 14.25330, 55],    // Castel Nuovo
    [0.36, 40.83840, 14.25330, 55],
    [0.40, 40.84380, 14.23900, 265],   // Castel Sant'Elmo on Vomero hill
    [0.50, 40.84380, 14.23900, 265],
    [0.60, 40.82140, 14.42610, 950],   // Mount Vesuvius across the bay
    [0.78, 40.82140, 14.42610, 950],
  ],
};
