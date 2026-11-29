import type { ReactNode } from "react";

interface StatsCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  hint?: string;
  progress?: number; // 0–100, renders a progress bar when provided
}

export default function StatsCard({
  icon,
  label,
  value,
  hint,
  progress,
}: StatsCardProps) {
  return (
    <div className="group rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16161a] to-[#121215] p-5 shadow-lg shadow-black/30 transition-all hover:border-white/[0.14]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
          {label}
        </p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-400 transition-colors group-hover:bg-orange-500/15">
          {icon}
        </span>
      </div>

      <p className="mt-3 text-2xl font-bold tracking-tight text-white tabular-nums">
        {value}
      </p>

      {typeof progress === "number" && (
        <div className="mt-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}

      {hint && <p className="mt-1.5 text-xs text-neutral-500">{hint}</p>}
    </div>
  );
}
