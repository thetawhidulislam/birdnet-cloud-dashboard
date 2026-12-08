export function Waveform({
  bars = 5,
  color = "bg-gold",
  live = true,
  heightClass = "h-4",
}: {
  bars?: number;
  color?: string;
  live?: boolean;
  heightClass?: string;
}) {
  const delays = ["0s", "0.15s", "0.3s", "0.1s", "0.25s", "0.05s", "0.2s"];
  return (
    <div className={`flex items-end gap-[3px] ${heightClass}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full ${color} ${live ? "animate-pulseBar" : ""}`}
          style={{
            height: "100%",
            animationDelay: delays[i % delays.length],
            transform: live ? undefined : `scaleY(${0.3 + (i % 3) * 0.25})`,
          }}
        />
      ))}
    </div>
  );
}
