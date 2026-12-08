"use client";

import { Topbar } from "@/components/Topbar";
import { Waveform } from "@/components/Waveform";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getDetections, audioUrl, ApiDetection } from "@/lib/api";
import { Play } from "lucide-react";

export default function LiveDetectionPage() {
  const { data, error, loading } = usePolling<ApiDetection[]>(() => getDetections(30), 5000);

  return (
    <>
      <Topbar title="Live Detection" subtitle="New detections appear automatically" />
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="panel p-4 sm:p-5 mb-6 flex items-center gap-4">
          <Waveform bars={6} live heightClass="h-6" />
          <div>
            <div className="text-sm text-ink">Listening for new detections</div>
            <div className="text-xs text-inkFaint">Polling the server every 5 seconds</div>
          </div>
        </div>

        <StatusBanner loading={loading} error={error} />

        <div className="space-y-3">
          {data?.length === 0 && !loading && (
            <div className="panel p-6 text-sm text-inkFaint text-center">
              No detections yet — recordings will appear here as soon as your ESP32 uploads one.
            </div>
          )}

          {data?.map((d, i) => {
            const url = audioUrl(d.audio_filename);
            return (
              <div
                key={d.id}
                className={`panel p-4 sm:p-5 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between lg:gap-0 ${
                  i === 0 ? "border-gold/50" : ""
                }`}
              >
                <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-5">
                  <div className="font-mono text-[10px] sm:text-xs text-inkDim w-24 sm:w-32 shrink-0 break-words">{d.timestamp}</div>
                  <div className="min-w-0">
                    <div className="text-base text-ink font-medium truncate">{d.species}</div>
                    <div className="text-xs text-inkFaint italic truncate">{d.scientific_name}</div>
                    <div className="text-xs text-inkDim mt-1">{d.device_id}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-6">
                  <div className="text-right">
                    <div className="eyebrow">Confidence</div>
                    <div
                      className={`font-mono text-lg ${
                        d.confidence > 0.85 ? "text-sage" : "text-gold"
                      }`}
                    >
                      {Math.round(d.confidence * 100)}%
                    </div>
                  </div>
                  {url ? (
                    <audio controls src={url} className="h-9 w-full min-w-[200px] sm:w-auto" />
                  ) : (
                    <span className="w-10 h-10 rounded-full bg-surface2 border border-edge flex items-center justify-center text-inkFaint">
                      <Play size={15} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
