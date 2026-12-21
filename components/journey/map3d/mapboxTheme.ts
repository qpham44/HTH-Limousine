import type { Map as MBMap } from 'mapbox-gl';

/**
 * Mapbox settings for the destination map: the Standard style (real 3D
 * buildings, landmarks and trees), a day, dusk or night light, no shop or
 * restaurant labels, and Mapbox Terrain for relief.
 *
 * The token is a public (pk.) token read from NEXT_PUBLIC_MAPBOX_TOKEN
 * (NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN also accepted). Restrict it to the
 * site's domains in the Mapbox account.
 */

export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || '';
/** Mapbox Standard: real 3D buildings, landmarks and trees, lit by a light preset. */
export const MAPBOX_STYLE = 'mapbox://styles/mapbox/standard';

export const INITIAL_VIEW = {
  center: [106.7009, 10.7769] as [number, number],
  zoom: 7.4,
  pitch: 60,
  bearing: -20,
};

/** Where our own layers go: under the basemap's road and place names. */
export const MB_BEFORE = 'road-label';

/** Camera for a chosen place: low and tilted, so buildings and bridges read in 3D (zoom >= 15, pitch >= 60). */
export const DEST_VIEW = { zoom: 15.5, pitch: 65, bearing: -25, speed: 0.9, curve: 1.4 };

/** The three lights a visitor can pick. Daylight is the default. */
export type LightPreset = 'day' | 'dusk' | 'night';
export const LIGHT_PRESETS: LightPreset[] = ['day', 'dusk', 'night'];

/**
 * The chosen drive under each light: a soft halo, a casing and the line itself.
 * Day and dusk use a pale casing so the gold reads on light land; at night the
 * casing goes dark and the line turns a brighter gold.
 */
export const ACTIVE_ROUTE_PAINT: Record<LightPreset, { glow: string; glowOpacity: number; casing: string; casingOpacity: number; line: string }> = {
  day: { glow: '#D4AF37', glowOpacity: 0.3, casing: '#FFFFFF', casingOpacity: 0.92, line: '#A8781C' },
  dusk: { glow: '#F0C46A', glowOpacity: 0.42, casing: '#FFF4E0', casingOpacity: 0.88, line: '#B07A1E' },
  night: { glow: '#E9C46A', glowOpacity: 0.5, casing: '#0B0E16', casingOpacity: 0.85, line: '#F2D27A' },
};

/** Switch the basemap light. Mapbox fades between presets on its own. */
export function setLightPreset(map: MBMap, light: LightPreset) {
  try {
    map.setConfigProperty('basemap', 'lightPreset', light);
  } catch {
    /* the style is not ready yet; the next style.load applies it */
  }
}

/**
 * Mapbox Standard, configured: the chosen light (daylight by default), no shop
 * or restaurant labels, and the terrain source used for 3D relief at Da Lat,
 * Bao Loc and Vung Tau.
 */
export function applyStandardTheme(map: MBMap, light: LightPreset = 'day') {
  const set = (key: string, value: unknown) => {
    try {
      map.setConfigProperty('basemap', key, value as never);
    } catch {
      /* an option this style version does not have */
    }
  };
  set('lightPreset', light);
  set('showPointOfInterestLabels', false);
  set('showTransitLabels', false);
  // No highway shields or road names (QL50, CT.01 …): the 25 HTH routes
  // drawn on top are the only roads the map is about.
  set('showRoadLabels', false);
  // White-model look: pale land, white buildings, blue-grey water, moss parks,
  // and no basemap place names (the "Khu phố …" wards); our own labels name the places.
  set('theme', 'faded');
  set('showPlaceLabels', false);
  set('colorLand', '#F3F2EE');
  set('colorGreenspace', '#9DB184');
  set('colorWater', '#B9CCD2');
  set('colorBuildings', '#FBFBFA');
  set('colorAdminBoundaries', '#C9C3B8');
  set('show3dFacades', false);
  set('showPedestrianRoads', false);
  // Mapbox's own 3D trees, objects and landmark models are off: they cost frames on
  // every trip. Close in, our own buildings rise in 3D, coloured by height (below).
  set('show3dObjects', false);
  set('show3dBuildings', false);
  set('show3dLandmarks', false);
  set('colorBuildingHighlight', '#F6C453');
  if (!map.getSource('jm-streets')) map.addSource('jm-streets', { type: 'vector', url: 'mapbox://mapbox.mapbox-streets-v8' });
  if (!map.getLayer('jm-buildings')) {
    map.addLayer({
      id: 'jm-buildings', type: 'fill-extrusion', source: 'jm-streets', 'source-layer': 'building', minzoom: 14,
      filter: ['==', ['get', 'extrude'], 'true'],
      slot: 'middle',
      paint: {
        // Low houses warm stone, mid-rise champagne, towers deep gold.
        'fill-extrusion-color': ['interpolate', ['linear'], ['get', 'height'], 0, '#E8CFA6', 12, '#D9AE6A', 30, '#C98B3E', 80, '#A8652A', 200, '#7E3F1A'],
        'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15, ['get', 'height']],
        'fill-extrusion-base': ['get', 'min_height'],
        'fill-extrusion-opacity': 0.92,
        'fill-extrusion-emissive-strength': 0.35,
      },
    } as never);
  }
  // Dusk haze on the horizon, so the tilted relief reads with depth.
  try {
    map.setFog({ range: [1, 9], color: '#F3C9A0', 'high-color': '#6E7FB0', 'horizon-blend': 0.18, 'space-color': '#2A2F4A', 'star-intensity': 0.1 });
  } catch {
    /* fog not supported here */
  }
  if (!map.getSource('mapbox-dem')) {
    map.addSource('mapbox-dem', { type: 'raster-dem', url: 'mapbox://mapbox.mapbox-terrain-dem-v1', tileSize: 512, maxzoom: 14 });
  }
}

/* The basemap's own road network, hidden on the regional view so only the 25
   HTH routes show, and back (at its normal colours) once the camera is close
   enough to a destination for streets to help. Standard has no switch for
   roads, so their colours go transparent instead. */
export const BASEMAP_ROADS_FROM_ZOOM = 11;
const ROAD_COLOURS = {
  colorMotorways: '#D8D4CB',
  colorTrunks: '#DDD9D0',
  colorRoads: '#E2DFD8',
};
const CLEAR = 'hsla(0, 0%, 0%, 0)';

export function setBasemapRoads(map: MBMap, visible: boolean) {
  for (const [key, colour] of Object.entries(ROAD_COLOURS)) {
    try {
      map.setConfigProperty('basemap', key, (visible ? colour : CLEAR) as never);
    } catch {
      /* an option this style version does not have */
    }
  }
}
