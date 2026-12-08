// Your ESP32 doesn't currently send GPS coordinates with each upload, so the
// map can't plot exact detection locations automatically. As a practical
// stand-in, set each device's fixed location here (where you've physically
// placed it), and the map will plot real detections at their device's location.
//
// To get per-detection GPS instead (e.g. for a mobile/roaming device), you'd
// add a GPS module to the ESP32 and send lat/lng as extra form fields on
// /upload, then store them per-detection instead of using this static map.

export const deviceLocations: Record<string, { lat: number; lng: number; label: string }> = {
  "esp32-1": { lat: 60.4038, lng: 25.1049, label: "ESP32 #1 — Kerava" },
  "esp32-2": { lat: 60.2055, lng: 24.6559, label: "ESP32 #2 — Espoo" },
  "esp32-3": { lat: 60.1699, lng: 24.9384, label: "ESP32 #3 — Helsinki" },
};

export const defaultLocation = { lat: 60.2, lng: 24.9 };
