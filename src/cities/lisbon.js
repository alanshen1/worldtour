// Lisbon, real: Google Photorealistic 3D Tiles. Golden Atlantic afternoon light: across the Tagus right between the red
// suspension towers of the 25 de Abril Bridge, east along the sunlit riverfront to the yellow arcades of Praça do
// Comércio, climbing over Baixa and Castelo de São Jorge atop the castle hill, across the terracotta roofs of Alfama
// past the white dome of the National Pantheon, and back out over the wide Tagus estuary to the portal.
// The origin is on the Tagus off Praça do Comércio (sea level), so every `alt` is metres above the river: the 25 de
// Abril Bridge deck is ~70 m (towers 190 m), Castelo de São Jorge hill ~110 m, and the Pantheon dome ~120 m.
export default {
  kind: 'tiles',
  lat: 38.7030, lon: -9.1365,   // the Tagus River off Praça do Comércio
  approxGroundM: 54,   // measured ground at the origin; used only if the live measurement fails
  duration: 64,
  look: {
    sky: { top: 0x366eb8, horizon: 0xf5d4a6, bottom: 0xcab59c, haze: 0.48 },
    sun: { dir: [0.76, 0.30, -0.58], color: 0xffd29a, disc: 0xffe4bc, size: 0.0004 },
    fog: { color: 0xe4ceb4, density: 0.00016 },
    tint: 0xfff1df, exposure: 1.02,
  },
  path: [
    [38.6895, -9.1798, 132],   // over the Tagus just west of the 25 de Abril Bridge
    [38.6912, -9.1764, 135],   // mid-span over the bridge deck, between the 190 m red towers
    [38.6934, -9.1710, 126],   // along the Tagus towards Alcântara
    [38.6966, -9.1628, 110],
    [38.6996, -9.1540, 96],    // off Santos and Cais do Sodré
    [38.7024, -9.1456, 90],
    [38.7048, -9.1388, 95],    // approaching Praça do Comércio
    [38.7078, -9.1360, 125],   // turning north over Praça do Comércio and Baixa
    [38.7114, -9.1355, 165],   // climbing past Santa Justa towards the castle hill
    [38.7142, -9.1338, 185],   // over Castelo de São Jorge
    [38.7150, -9.1300, 180],   // sweeping east over Alfama's terracotta roofs
    [38.7140, -9.1258, 165],   // beside the white dome of the National Pantheon
    [38.7116, -9.1228, 140],   // descending towards the riverfront
    [38.7090, -9.1208, 120],   // out over the Tagus estuary
    [38.7062, -9.1192, 108],   // the portal, wide Tagus waters ahead
  ],
  focus: [
    [0.08, 38.69680, -9.17310, 120],   // 25 de Abril Bridge north tower
    [0.14, 38.69680, -9.17310, 120],
    [0.24, 38.70750, -9.13640, 35],    // Praça do Comércio ahead on the waterfront
    [0.44, 38.70750, -9.13640, 35],
    [0.52, 38.70820, -9.13680, 40],    // Arco da Rua Augusta and Baixa
    [0.60, 38.70820, -9.13680, 40],
    [0.64, 38.71390, -9.13360, 125],   // Castelo de São Jorge
    [0.72, 38.71390, -9.13360, 125],
    [0.74, 38.71500, -9.12470, 95],    // National Pantheon and Alfama
    [0.78, 38.71500, -9.12470, 95],
  ],
};
