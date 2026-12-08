"use client";

import { Topbar } from "@/components/Topbar";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getAudioFiles, audioUrl, ApiAudioFile } from "@/lib/api";
import { Download, FileAudio } from "lucide-react";

export default function AudioFilesPage() {
  const { data, error, loading } = usePolling<ApiAudioFile[]>(() => getAudioFiles(100), 10000);

  return (
    <>
      <Topbar title="Audio Files" subtitle="Every uploaded recording, with its detection result" />
      <div className="p-4 sm:p-6 lg:p-8">
        <StatusBanner loading={loading} error={error} />

        {data?.length === 0 && !loading && (
          <div className="panel p-6 text-sm text-inkFaint text-center">No uploads yet.</div>
        )}

        {data && data.length > 0 && (
          <div className="panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-edge text-left eyebrow">
                    <th className="px-5 py-3 font-normal">File</th>
                    <th className="px-5 py-3 font-normal">Detected</th>
                    <th className="px-5 py-3 font-normal">Confidence</th>
                    <th className="px-5 py-3 font-normal">Device</th>
                    <th className="px-5 py-3 font-normal">Uploaded</th>
                    <th className="px-5 py-3 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((f) => {
                    const url = audioUrl(f.audio_filename);
                    return (
                      <tr key={f.id} className="border-b border-edge last:border-0 hover:bg-surface2/40">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <FileAudio size={15} className="text-inkFaint" />
                            <span className="font-mono text-xs text-ink">{f.audio_filename}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-ink">{f.top_species ?? "No detection"}</td>
                        <td className="px-5 py-3.5">
                          {f.top_confidence != null ? (
                            <span className={`font-mono ${f.top_confidence > 0.85 ? "text-sage" : "text-gold"}`}>
                              {Math.round(f.top_confidence * 100)}%
                            </span>
                          ) : (
                            <span className="text-inkFaint">—</span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-inkDim text-xs">{f.device_id}</td>
                        <td className="px-5 py-3.5 text-inkDim text-xs">{f.timestamp}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex flex-wrap items-center justify-end gap-2 lg:flex-nowrap">
                            {url && (
                              <>
                                <audio controls src={url} className="h-8 w-full min-w-[200px] sm:w-auto" />
                                <a
                                  href={url}
                                  download
                                  aria-label={`Download ${f.audio_filename}`}
                                  className="w-10 h-10 sm:w-8 sm:h-8 shrink-0 rounded-md bg-surface2 border border-edge flex items-center justify-center hover:border-sky hover:text-sky transition-colors text-inkDim"
                                >
                                  <Download size={13} />
                                </a>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
