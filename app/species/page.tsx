"use client";

import { Topbar } from "@/components/Topbar";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getSpecies, ApiSpecies } from "@/lib/api";
import { Bird } from "lucide-react";

export default function SpeciesLibraryPage() {
  const { data, error, loading } = usePolling<ApiSpecies[]>(getSpecies, 15000);

  return (
    <>
      <Topbar title="Species Library" subtitle="Every species detected across all stations" />
      <div className="p-4 sm:p-6 lg:p-8">
        <StatusBanner loading={loading} error={error} />

        {data?.length === 0 && !loading && (
          <div className="panel p-6 text-sm text-inkFaint text-center">
            No species detected yet.
          </div>
        )}

        <div className="grid min-w-0 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {data?.map((sp) => (
            <div
              key={sp.species}
              className="panel min-w-0 p-4 sm:p-5 hover:border-gold/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-md bg-surface2 border border-edge flex items-center justify-center text-sage group-hover:text-gold transition-colors">
                  <Bird size={20} strokeWidth={1.6} />
                </div>
                <span
                  className={`font-mono text-sm ${
                    sp.avg_confidence > 0.85 ? "text-sage" : "text-gold"
                  }`}
                >
                  {Math.round(sp.avg_confidence * 100)}%
                </span>
              </div>
              <div className="text-base text-ink font-medium break-words">{sp.species}</div>
              <div className="text-xs text-inkFaint italic mb-4 break-words">{sp.scientific_name}</div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-edge pt-3">
                <span className="text-inkDim">{sp.detection_count} detections</span>
                <span className="text-inkDim">Last seen {sp.last_seen}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
