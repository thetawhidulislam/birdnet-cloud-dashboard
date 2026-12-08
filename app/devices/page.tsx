"use client";

import { Topbar } from "@/components/Topbar";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getDevices, ApiDevice } from "@/lib/api";
import { Cpu, UploadCloud } from "lucide-react";

function isRecentlyOnline(lastUpload: string) {
  const last = new Date(lastUpload.replace(" ", "T"));
  const diffMinutes = (Date.now() - last.getTime()) / 60000;
  return diffMinutes < 10;
}

export default function DevicesPage() {
  const { data, error, loading } = usePolling<ApiDevice[]>(getDevices, 15000);

  return (
    <>
      <Topbar title="ESP32 Devices" subtitle="Manage every recording station on your network" />
      <div className="p-4 sm:p-6 lg:p-8">
        <StatusBanner loading={loading} error={error} />

        {data?.length === 0 && !loading && (
          <div className="panel p-6 text-sm text-inkFaint text-center">
            No devices have uploaded yet. Once your ESP32 sends its first clip, it'll appear here.
          </div>
        )}

        <div className="grid min-w-0 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {data?.map((d) => {
            const online = isRecentlyOnline(d.last_upload);
            return (
              <div key={d.device_id} className="panel min-w-0 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-md bg-surface2 border border-edge flex items-center justify-center text-sky">
                      <Cpu size={16} strokeWidth={1.8} />
                    </div>
                    <span className="text-ink font-medium min-w-0 break-all">{d.device_id}</span>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 text-xs font-mono ${
                      online ? "text-sage" : "text-inkFaint"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${online ? "bg-sage" : "bg-inkFaint"}`} />
                    {online ? "online" : "offline"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-inkDim mb-4">
                  <UploadCloud size={14} />
                  <span className="font-mono text-ink">{d.total_uploads}</span> total uploads
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-edge pt-3">
                  <span className="text-inkFaint">Last upload</span>
                  <span className="font-mono text-inkDim break-all">{d.last_upload}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
