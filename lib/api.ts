// Central place for the backend URL. Override at build/deploy time with
// NEXT_PUBLIC_API_BASE_URL if your server address ever changes.
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://92.5.108.238:8000";

export type ApiDetection = {
  id: number;
  timestamp: string;
  device_id: string;
  species: string;
  scientific_name: string;
  confidence: number;
  audio_filename: string | null;
};

export type ApiSpecies = {
  species: string;
  scientific_name: string;
  detection_count: number;
  avg_confidence: number;
  last_seen: string;
};

export type ApiAudioFile = {
  id: number;
  timestamp: string;
  device_id: string;
  audio_filename: string;
  total_detections: number;
  top_species: string | null;
  top_confidence: number | null;
};

export type ApiDevice = {
  device_id: string;
  total_uploads: number;
  last_upload: string;
};

export type ApiDashboardStats = {
  birds_today: number;
  species_today: number;
  uploads_today: number;
  devices_online: number;
  devices_total: number;
  last_upload: string | null;
};

async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}`);
  }
  return res.json();
}

export const getDashboardStats = () => apiGet<ApiDashboardStats>("/dashboard");
export const getDetections = (limit = 50) => apiGet<ApiDetection[]>(`/detections?limit=${limit}`);
export const getSpecies = () => apiGet<ApiSpecies[]>("/species");
export const getAudioFiles = (limit = 100) => apiGet<ApiAudioFile[]>(`/audio-files?limit=${limit}`);
export const getDevices = () => apiGet<ApiDevice[]>("/devices");

export function audioUrl(filename: string | null) {
  if (!filename) return null;
  return `${API_BASE_URL}/audio/${filename}`;
}
