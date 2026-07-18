"use client";

import { useEffect, useRef } from "react";

interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
}

export function DonutChart({ data, size = 180 }: DonutChartProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = size / 2 - 16;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const circles = svg.querySelectorAll<SVGCircleElement>("circle[data-animated]");
    circles.forEach((c) => {
      c.style.strokeDashoffset = `${circumference}`;
      requestAnimationFrame(() => {
        c.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)";
        c.style.strokeDashoffset = c.dataset.offset || "0";
      });
    });
  }, [data, circumference]);

  let offset = 0;

  return (
    <div className="flex items-center gap-6">
      <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth="16" />
        {data.map((d, i) => {
          const pct = (d.value / total) * 100;
          const dash = (pct / 100) * circumference;
          const currentOffset = offset;
          offset += dash;
          return (
            <circle
              key={i}
              data-animated
              data-offset={currentOffset}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={currentOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              strokeLinecap="butt"
            />
          );
        })}
        <text x="50%" y="48%" textAnchor="middle" className="fill-[#0a2d4d] font-bold" style={{ fontSize: 16 }}>
          {total.toLocaleString("pt-BR")}
        </text>
        <text x="50%" y="58%" textAnchor="middle" className="fill-[#64748b]" style={{ fontSize: 8 }}>
          Total
        </text>
      </svg>
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
            <span className="text-[#475569] flex-1">{d.label}</span>
            <span className="font-semibold text-[#0a2d4d]">
              {((d.value / total) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
