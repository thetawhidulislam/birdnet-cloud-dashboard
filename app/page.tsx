"use client";

import { Topbar } from "@/components/Topbar";
import { StatCard } from "@/components/StatCard";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getDashboardStats, getDetections, ApiDetection, ApiDashboardStats } from "@/lib/api";
import { Bird, Layers, UploadCloud, Cpu } from "lucide-react";

export default function DashboardPage() {
  const stats = usePolling<ApiDashboardStats>(getDashboardStats, 8000);
  const recent = usePolling<ApiDetection[]>(() => getDetections(5), 8000);

  const s = stats.data;

  return (
    <>
      <Topbar title="Dashboard" subtitle="Overview of today's activity across all stations" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
        <StatusBanner loading={stats.loading} error={stats.error} />

        {s && (
          <>
            <div>
              <div className="eyebrow mb-3">Today</div>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <StatCard label="Birds" value={s.birds_today} icon={Bird} />
                <StatCard label="Species" value={s.species_today} icon={Layers} accent="text-sage" />
                <StatCard label="Uploads" value={s.uploads_today} icon={UploadCloud} accent="text-sky" />
                <StatCard
                  label="ESP32 Online"
                  value={`${s.devices_online}/${s.devices_total}`}
                  icon={Cpu}
                  accent="text-gold"
                />
              </div>
            </div>

            <div className="panel p-4 sm:p-5">
              <div className="eyebrow mb-4">Recent detections</div>
              {recent.data && recent.data.length > 0 ? (
                <div className="space-y-1">
                  {recent.data.map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 border-b border-edge last:border-0 lg:gap-x-0 lg:gap-y-0"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center sm:gap-3">
                        <span className="font-mono text-[10px] sm:text-xs text-inkDim w-20 sm:w-32 shrink-0 truncate">
                          {d.timestamp.split(" ")[1] ?? d.timestamp}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm text-ink truncate">{d.species}</div>
                          <div className="text-xs text-inkFaint italic truncate">{d.scientific_name}</div>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs sm:text-sm shrink-0 ${
                          d.confidence > 0.85 ? "text-sage" : "text-gold"
                        }`}
                      >
                        {Math.round(d.confidence * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-inkFaint">
                  No detections yet — waiting for your first upload.
                </div>
              )}
            </div>

            <div className="text-xs text-inkFaint">
              Last upload: {s.last_upload ?? "none yet"} · refreshes automatically every 8 seconds
            </div>
          </>
        )}
      </div>
    </>
  );
}
