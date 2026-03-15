"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  Legend,
} from "recharts";
import type { DISCScores } from "@/lib/scoring";
import { getAxisLabel, getDimensionColor } from "@/lib/scoring";

interface DISCRadarChartProps {
  natural: DISCScores;
  adapted: DISCScores;
}

export function DISCRadarChart({ natural, adapted }: DISCRadarChartProps) {
  const data = (["D", "I", "S", "C"] as const).map((dim) => ({
    dimension: getAxisLabel(dim),
    Natural: natural[dim],
    Adaptado: adapted[dim],
  }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis
          dataKey="dimension"
          tick={{ fill: "#374151", fontSize: 13, fontWeight: 600 }}
        />
        <PolarRadiusAxis
          angle={45}
          domain={[0, 100]}
          tick={{ fill: "#9ca3af", fontSize: 10 }}
        />
        <Radar
          name="Perfil Natural"
          dataKey="Natural"
          stroke="#1a1a2e"
          fill="#1a1a2e"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Radar
          name="Perfil Adaptado"
          dataKey="Adaptado"
          stroke="#e94560"
          fill="#e94560"
          fillOpacity={0.1}
          strokeWidth={2}
          strokeDasharray="5 5"
        />
        <Legend
          wrapperStyle={{ fontSize: 12 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

interface DISCBarChartProps {
  scores: DISCScores;
  title?: string;
}

export function DISCBarChart({ scores }: DISCBarChartProps) {
  const data = (["D", "I", "S", "C"] as const).map((dim) => ({
    dimension: getAxisLabel(dim),
    short: dim,
    value: scores[dim],
    color: getDimensionColor(dim),
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fill: "#9ca3af", fontSize: 11 }}
        />
        <YAxis
          dataKey="dimension"
          type="category"
          tick={{ fill: "#374151", fontSize: 12, fontWeight: 600 }}
          width={100}
        />
        <Tooltip
          formatter={(value) => [`${value}%`, "Intensidad"]}
          contentStyle={{
            borderRadius: 12,
            border: "none",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        />
        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={32}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface IntensityBarsProps {
  scores: DISCScores;
}

export function IntensityBars({ scores }: IntensityBarsProps) {
  const dimensions = (["D", "I", "S", "C"] as const).map((dim) => ({
    key: dim,
    label: getAxisLabel(dim),
    value: scores[dim],
    color: getDimensionColor(dim),
  }));

  return (
    <div className="space-y-4">
      {dimensions.map((dim) => (
        <div key={dim.key}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: dim.color }}
              >
                {dim.key}
              </div>
              <span className="text-sm font-semibold text-gray-700">
                {dim.label}
              </span>
            </div>
            <span className="text-lg font-bold" style={{ color: dim.color }}>
              {dim.value}%
            </span>
          </div>
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${dim.value}%`,
                backgroundColor: dim.color,
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 mt-0.5 px-1">
            <span>Bajo</span>
            <span>Medio</span>
            <span>Alto</span>
          </div>
        </div>
      ))}
    </div>
  );
}

interface WheelProps {
  dominant: string;
  secondary: string;
}

export function DISCWheel({ dominant, secondary }: WheelProps) {
  const segments = [
    { dim: "D", label: "Dominancia", color: "#DC2626", angle: 315 },
    { dim: "I", label: "Influencia", color: "#F59E0B", angle: 45 },
    { dim: "S", label: "Estabilidad", color: "#10B981", angle: 135 },
    { dim: "C", label: "Cumplimiento", color: "#3B82F6", angle: 225 },
  ];

  return (
    <div className="relative w-64 h-64 mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {segments.map((seg, i) => {
          const isActive =
            seg.dim === dominant || seg.dim === secondary;
          const isPrimary = seg.dim === dominant;
          const startAngle = (i * 90 - 45) * (Math.PI / 180);
          const endAngle = ((i + 1) * 90 - 45) * (Math.PI / 180);
          const r = 85;
          const cx = 100;
          const cy = 100;
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy + r * Math.sin(endAngle);

          const midAngle = ((startAngle + endAngle) / 2);
          const labelR = 55;
          const lx = cx + labelR * Math.cos(midAngle);
          const ly = cy + labelR * Math.sin(midAngle);

          return (
            <g key={seg.dim}>
              <path
                d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                fill={seg.color}
                opacity={isActive ? 1 : 0.25}
                stroke="white"
                strokeWidth="2"
              />
              <text
                x={lx}
                y={ly - 8}
                textAnchor="middle"
                fill="white"
                fontSize={isPrimary ? "22" : "18"}
                fontWeight="bold"
              >
                {seg.dim}
              </text>
              <text
                x={lx}
                y={ly + 8}
                textAnchor="middle"
                fill="white"
                fontSize="7"
                fontWeight="500"
              >
                {seg.label}
              </text>
            </g>
          );
        })}
        <circle
          cx="100"
          cy="100"
          r="22"
          fill="white"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
        <text
          x="100"
          y="97"
          textAnchor="middle"
          fill="#1a1a2e"
          fontSize="11"
          fontWeight="800"
        >
          {dominant}
          {secondary}
        </text>
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fill="#9ca3af"
          fontSize="6"
        >
          PERFIL
        </text>
      </svg>
    </div>
  );
}
