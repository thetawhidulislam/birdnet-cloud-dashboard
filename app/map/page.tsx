"use client";

import dynamic from "next/dynamic";
import { Topbar } from "@/components/Topbar";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getDetections, ApiDetection } from "@/lib/api";
import { deviceLocations, defaultLocation } from "@/lib/deviceLocations";

const DetectionMap = dynamic(() => import("@/components/DetectionMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center text-inkFaint text-sm">
      Loading map…
    </div>
  ),
});

export default function MapPage() {
  const { data, error, loading } = usePolling<ApiDetection[]>(() => getDetections(100), 15000);

  return (
    <>
      <Topbar title="Map" subtitle="Detections plotted at each device's configured location" />
      <div className="p-4 sm:p-6 lg:p-8">
        <StatusBanner loading={loading} error={error} />
        <p className="text-xs text-inkFaint mb-4">
          Your ESP32 doesn't send GPS yet, so pins are placed at each device's fixed location
          (edit <code className="font-mono">lib/deviceLocations.ts</code>) rather than an exact
          detection point.
        </p>

        {data && (
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[calc(100vh-220px)]">
            <div className="panel min-w-0 h-[300px] sm:h-[400px] lg:h-full lg:col-span-2 p-2 overflow-hidden">
              <DetectionMap detections={data} />
            </div>
            <div className="panel min-w-0 max-h-[400px] lg:max-h-none p-4 sm:p-5 overflow-y-auto">
              <div className="eyebrow mb-4">Recent pins</div>
              <div className="space-y-4">
                {data.slice(0, 20).map((d) => {
                  const loc = deviceLocations[d.device_id] ?? { ...defaultLocation, label: d.device_id };
                  return (
                    <div key={d.id} className="border-b border-edge pb-4 last:border-0">
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <span className="min-w-0 truncate text-sm text-ink font-medium">{d.species}</span>
                        <span
                          className={`font-mono text-xs ${
                            d.confidence > 0.85 ? "text-sage" : "text-gold"
                          }`}
                        >
                          {Math.round(d.confidence * 100)}%
                        </span>
                      </div>
                      <div className="text-xs text-inkDim mt-1">{loc.label}</div>
                      <div className="text-xs text-inkFaint font-mono mt-0.5">{d.timestamp}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
