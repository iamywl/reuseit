"use client";

interface MannerTempProps {
  temperature: number;
  size?: "sm" | "md" | "lg";
}

export default function MannerTemp({ temperature, size = "md" }: MannerTempProps) {
  const sizeMap = {
    sm: { outer: 40, inner: 32, stroke: 3, text: "text-[10px]" },
    md: { outer: 56, inner: 46, stroke: 4, text: "text-xs" },
    lg: { outer: 80, inner: 66, stroke: 5, text: "text-sm" },
  };

  const s = sizeMap[size];
  const radius = (s.inner - s.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedTemp = Math.max(0, Math.min(100, temperature));
  const progress = (clampedTemp / 100) * circumference;

  const getColor = (temp: number) => {
    if (temp < 30) return "#EF4444";
    if (temp < 36.5) return "#F59E0B";
    if (temp <= 50) return "#10B981";
    return "#3B82F6";
  };

  const getEmoji = (temp: number) => {
    if (temp < 30) return "😰";
    if (temp < 36.5) return "😐";
    if (temp <= 50) return "😊";
    return "😍";
  };

  const color = getColor(temperature);

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative" style={{ width: s.outer, height: s.outer }}>
        <svg
          width={s.outer}
          height={s.outer}
          className="transform -rotate-90"
        >
          <circle
            cx={s.outer / 2}
            cy={s.outer / 2}
            r={radius}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth={s.stroke}
          />
          <circle
            cx={s.outer / 2}
            cy={s.outer / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={s.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div
          className={`absolute inset-0 flex items-center justify-center font-bold ${s.text}`}
          style={{ color }}
        >
          {temperature.toFixed(1)}
        </div>
      </div>
      <span className="text-sm">{getEmoji(temperature)}</span>
    </div>
  );
}
