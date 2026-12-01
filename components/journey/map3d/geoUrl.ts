/**
 * Road lines and summits, built by scripts/journey/geo.py. The version is part
 * of the URL because /data/journey is cached for a day (and served stale for a
 * week): change it whenever geo.json is rebuilt, or returning visitors keep
 * the old routes. It is the first 8 hex digits of the file's SHA-1.
 */
export const GEO_URL = '/data/journey/geo.json?v=e82079c3';
