"use client";

import { useEffect, useRef } from "react";

interface LineChartProps {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  showArea?: boolean;
  secondSeries?: { label: string; value: number | null }[];
  secondColor?: string;
}

export function LineChart({
  data,
  height = 200,
  color = "#1a6fb0",
  showArea = true,
  secondSeries,
  secondColor = "#60a5fa",
}: LineChartProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement>("path[data-animated]");
    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.animation = "dash 1.8s ease-out forwards";
    });
  }, [data, secondSeries]);

  const width = 100;
  const padding = 4;
  const allValues = [
    ...data.map((d) => d.value),
    ...(secondSeries?.map((d) => d.value).filter((v): v is number => v !== null) || []),
  ];
  const max = Math.max(...allValues) * 1.1;
  const min = Math.min(0, ...allValues);

  const toPoints = (series: { label: string; value: number | null }[]) => {
    const valid = series.map((d, i) => ({
      x: (i / (series.length - 1)) * (width - padding * 2) + padding,
      y: d.value === null ? null : height - ((d.value - min) / (max - min)) * (height - 20) - 10,
    }));
    return valid;
  };

  const pts = toPoints(data);
  const pts2 = secondSeries ? toPoints(secondSeries) : [];

  const buildPath = (points: { x: number; y: number | null }[]) => {
    let path = "";
    let started = false;
    points.forEach((p, i) => {
      if (p.y === null) return;
      if (!started) {
        path += `M${p.x},${p.y}`;
        started = true;
      } else {
        const prev = points[i - 1];
        if (prev && prev.y !== null) {
          const cx = (prev.x + p.x) / 2;
          path += ` C${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`;
        } else {
          path += ` L${p.x},${p.y}`;
        }
      }
    });
    return path;
  };

  const linePath = buildPath(pts);
  const linePath2 = buildPath(pts2);
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${height} L${pts[0].x},${height} Z`;

  return (
    <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`area-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((p) => (
        <line key={p} x1="0" y1={height * p} x2={width} y2={height * p} stroke="#f1f5f9" strokeWidth="0.3" />
      ))}
      {showArea && <path d={areaPath} fill={`url(#area-${color.replace("#", "")})`} />}
      {secondSeries && linePath2 && (
        <path data-animated d={linePath2} fill="none" stroke={secondColor} strokeWidth="0.8" strokeDasharray="2 2" />
      )}
      <path data-animated d={linePath} fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) =>
        p.y === null ? null : (
          <circle key={i} cx={p.x} cy={p.y} r="0.8" fill={color} />
        )
      )}
    </svg>
  );
}
