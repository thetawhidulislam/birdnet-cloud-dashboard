import { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  unit,
  icon: Icon,
  accent = "text-gold",
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon?: LucideIcon;
  accent?: string;
}) {
  return (
    <div className="panel p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{label}</span>
        {Icon && <Icon size={16} className={accent} strokeWidth={1.8} />}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-2xl sm:text-3xl text-ink">{value}</span>
        {unit && <span className="text-sm text-inkDim">{unit}</span>}
      </div>
    </div>
  );
}
