"use client";

import { useEffect, useRef } from "react";

interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  formatValue?: (v: number) => string;
}

export function BarChart({ data, height = 200, formatValue }: BarChartProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const bars = node.querySelectorAll<HTMLElement>("[data-bar]");
    bars.forEach((bar) => {
      bar.style.height = "0%";
      requestAnimationFrame(() => {
        bar.style.transition = "height 1s cubic-bezier(0.16, 1, 0.3, 1)";
        bar.style.height = bar.dataset.height + "%";
      });
    });
  }, [data]);

  const max = Math.max(...data.map((d) => Math.abs(d.value)));

  return (
    <div ref={ref} className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
          <div className="text-[10px] font-semibold text-[#0a2d4d]">
            {formatValue ? formatValue(d.value) : d.value}
          </div>
          <div className="w-full rounded-t-lg flex-1 flex items-end" style={{ maxHeight: height - 30 }}>
            <div
              data-bar
              data-height={(Math.abs(d.value) / max) * 100}
              className="w-full rounded-t-lg"
              style={{ background: d.color || "#1a6fb0", height: "0%" }}
            />
          </div>
          <div className="text-[10px] text-[#64748b]">{d.label}</div>
        </div>
      ))}
    </div>
  );
}
