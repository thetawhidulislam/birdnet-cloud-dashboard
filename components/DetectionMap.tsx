"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ApiDetection } from "@/lib/api";
import { deviceLocations, defaultLocation } from "@/lib/deviceLocations";

export default function DetectionMap({ detections }: { detections: ApiDetection[] }) {
  const center: [number, number] = [defaultLocation.lat, defaultLocation.lng];

  return (
    <MapContainer
      center={center}
      zoom={9}
      scrollWheelZoom={true}
      className="h-full w-full"
      style={{ height: "100%", width: "100%", borderRadius: "10px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {detections.map((d) => {
        const loc = deviceLocations[d.device_id] ?? { ...defaultLocation, label: d.device_id };
        return (
          <CircleMarker
            key={d.id}
            center={[loc.lat, loc.lng]}
            radius={8}
            pathOptions={{
              color: d.confidence > 0.85 ? "#6FA98C" : "#E8A33D",
              fillColor: d.confidence > 0.85 ? "#6FA98C" : "#E8A33D",
              fillOpacity: 0.7,
              weight: 2,
            }}
          >
            <Popup>
              <div style={{ fontFamily: "sans-serif" }}>
                <strong>{d.species}</strong>
                <br />
                {d.timestamp} · {Math.round(d.confidence * 100)}% confidence
                <br />
                {loc.label}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
