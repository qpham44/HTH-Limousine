/* Car models for the journey map; kept apart from models3d so the page can list them without loading three.js. */

/**
 * Cars a visitor can drive on the map (meshopt-compressed GLB files in /public/models/cars).
 * `turn` rotates each model about its vertical axis so the nose points along -Z, like the drawn van.
 */
export const MAP_CARS = [
  // First entry is the car the map drives: the yellow Porsche 911.
  { id: 'porsche_911_yellow', label: 'Porsche 911', turn: Math.PI },
  { id: 'mercedes-benz_maybach_2022', label: 'Mercedes-Maybach', turn: -Math.PI / 2 },
  { id: '2023_lexus_ls_500h', label: 'Lexus LS 500h', turn: Math.PI },
  { id: '2025_lexus_es_300h', label: 'Lexus ES 300h', turn: Math.PI },
  { id: '2023_lexus_rx450h', label: 'Lexus RX 450h', turn: Math.PI },
  { id: 'rolls-royce_ghost', label: 'Rolls-Royce Ghost', turn: Math.PI },
  { id: 'porsche_911_turbo_s', label: 'Porsche 911 Turbo S', turn: Math.PI / 2 },
  { id: 'bmw_m4csl', label: 'BMW M4 CSL', turn: Math.PI / 2 },
  { id: '2023_honda_civic_type_r', label: 'Honda Civic Type R', turn: Math.PI },
] as const;
export type MapCarId = (typeof MAP_CARS)[number]['id'];
