"use client";

import { Topbar } from "@/components/Topbar";
import { StatusBanner } from "@/components/StatusBanner";
import { usePolling } from "@/lib/usePolling";
import { getDetections, ApiDetection } from "@/lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

const inkDim = "#A9B3A6";
const edge = "#2C372E";
const commonGrid = {
  grid: { color: edge },
  ticks: { color: inkDim, font: { family: "var(--font-mono)", size: 11 } },
};

function buildDaily(detections: ApiDetection[]) {
  const counts: Record<string, number> = {};
  for (const d of detections) {
    const day = d.timestamp.split(" ")[0];
    counts[day] = (counts[day] || 0) + 1;
  }
  const days = Object.keys(counts).sort().slice(-7);
  return { labels: days, values: days.map((d) => counts[d]) };
}

function buildSpeciesDistribution(detections: ApiDetection[]) {
  const counts: Record<string, number> = {};
  for (const d of detections) {
    counts[d.species] = (counts[d.species] || 0) + 1;
  }
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return { labels: entries.map((e) => e[0]), values: entries.map((e) => e[1]) };
}

function buildHourly(detections: ApiDetection[]) {
  const counts = new Array(24).fill(0);
  for (const d of detections) {
    const timePart = d.timestamp.split(" ")[1];
    if (!timePart) continue;
    const hour = parseInt(timePart.split(":")[0], 10);
    if (!isNaN(hour)) counts[hour] += 1;
  }
  return counts;
}

export default function AnalyticsPage() {
  const { data, error, loading } = usePolling<ApiDetection[]>(() => getDetections(500), 20000);

  const daily = data ? buildDaily(data) : { labels: [], values: [] };
  const species = data ? buildSpeciesDistribution(data) : { labels: [], values: [] };
  const hourly = data ? buildHourly(data) : new Array(24).fill(0);

  const palette = ["#E8A33D", "#6FA98C", "#5B8AA6", "#C4593B", "#8C6A2E", "#4A5A4E", "#7A8C7E"];

  return (
    <>
      <Topbar title="Analytics" subtitle="Detection trends across species, time, and stations" />
      <div className="p-4 sm:p-6 lg:p-8">
        <StatusBanner loading={loading} error={error} />

        {data && data.length === 0 && (
          <div className="panel p-6 text-sm text-inkFaint text-center mb-4">
            Not enough detections yet to chart. This page fills in automatically as your
            stations upload more clips.
          </div>
        )}

        {data && data.length > 0 && (
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            <div className="panel min-w-0 w-full p-4 sm:p-5">
              <div className="eyebrow mb-4">Detections by day</div>
              <Bar
                data={{
                  labels: daily.labels,
                  datasets: [
                    {
                      data: daily.values,
                      backgroundColor: "#E8A33D",
                      borderRadius: 4,
                      maxBarThickness: 36,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { x: commonGrid, y: commonGrid },
                }}
              />
            </div>

            <div className="panel min-w-0 w-full p-4 sm:p-5">
              <div className="eyebrow mb-4">Species distribution</div>
              <Pie
                data={{
                  labels: species.labels,
                  datasets: [
                    {
                      data: species.values,
                      backgroundColor: palette,
                      borderColor: "#1B231D",
                      borderWidth: 2,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { color: inkDim, font: { size: 11 }, boxWidth: 10 },
                    },
                  },
                }}
              />
            </div>

            <div className="panel min-w-0 w-full p-4 sm:p-5 lg:col-span-2">
              <div className="eyebrow mb-4">Hourly detection pattern (all-time)</div>
              <Line
                data={{
                  labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
                  datasets: [
                    {
                      data: hourly,
                      borderColor: "#6FA98C",
                      backgroundColor: "rgba(111,169,140,0.15)",
                      fill: true,
                      tension: 0.35,
                      pointRadius: 0,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { x: commonGrid, y: commonGrid },
                }}
              />
            </div>

            <div className="panel min-w-0 w-full p-4 sm:p-5 lg:col-span-2">
              <div className="eyebrow mb-4">Top species</div>
              <div className="space-y-2.5">
                {species.labels.slice(0, 10).map((name, i) => {
                  const max = Math.max(...species.values);
                  return (
                    <div key={name} className="flex items-center gap-3">
                      <span className="text-xs text-inkDim w-40 truncate">{name}</span>
                      <div className="flex-1 h-2 rounded-full bg-surface2 overflow-hidden">
                        <div
                          className="h-full bg-gold rounded-full"
                          style={{ width: `${(species.values[i] / max) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-ink w-10 text-right">{species.values[i]}</span>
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
