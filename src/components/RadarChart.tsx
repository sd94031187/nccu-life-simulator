"use client";

import React from "react";
import { motion } from "framer-motion";
import { PlayerStats } from "@/types/game";

interface RadarChartProps {
  stats: PlayerStats;
}

/**
 * 畢業總結報告專用：政大人五維能力 SVG 雷達圖
 */
export function RadarChart({ stats }: RadarChartProps) {
  const size = 280;
  const center = size / 2;
  const maxRadius = 92;

  // 將五大數值正規化至 0 ~ 100
  const axes = [
    { label: "肝臟續航", score: Math.max(8, Math.min(100, stats.liver)), raw: `${stats.liver}` },
    { label: "精神韌性", score: Math.max(8, Math.min(100, stats.san)), raw: `${stats.san}` },
    { label: "學業 GPA", score: Math.max(8, Math.min(100, (stats.gpa / 4.3) * 100)), raw: stats.gpa.toFixed(2) },
    { label: "社交人脈", score: Math.max(8, Math.min(100, stats.social)), raw: `${stats.social}` },
    {
      label: "荷包實力",
      score: Math.max(8, Math.min(100, Math.max(0, stats.money) / 300)),
      raw: `NT$${stats.money.toLocaleString()}`,
    },
  ];

  const getPoint = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / axes.length - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * maxRadius * ratio,
      y: center + Math.sin(angle) * maxRadius * ratio,
    };
  };

  const gridLevels = [0.25, 0.5, 0.75, 1];
  const dataPoints = axes.map((axis, idx) => getPoint(idx, axis.score / 100));
  const polygonPath = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-64 w-64 sm:h-72 sm:w-72"
        role="img"
        aria-label="政大人五維能力雷達圖"
      >
        {/* 同心五邊形網格 */}
        {gridLevels.map((lvl) => {
          const pts = axes
            .map((_, idx) => {
              const p = getPoint(idx, lvl);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={lvl}
              points={pts}
              fill={lvl === 1 ? "rgba(22, 43, 73, 0.03)" : "none"}
              stroke="rgba(22, 43, 73, 0.16)"
              strokeWidth={lvl === 1 ? "1.3" : "0.9"}
              strokeDasharray={lvl === 1 ? undefined : "3 3"}
            />
          );
        })}

        {/* 軸線 */}
        {axes.map((_, idx) => {
          const end = getPoint(idx, 1);
          return (
            <line
              key={`axis-${idx}`}
              x1={center}
              y1={center}
              x2={end.x}
              y2={end.y}
              stroke="rgba(22, 43, 73, 0.18)"
              strokeWidth="1"
            />
          );
        })}

        {/* 玩家數值多邊形 */}
        <motion.polygon
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          style={{ transformOrigin: `${center}px ${center}px` }}
          points={polygonPath}
          fill="rgba(124, 29, 46, 0.24)"
          stroke="#7C1D2E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* 頂點圓點 */}
        {dataPoints.map((pt, idx) => (
          <motion.circle
            key={`pt-${idx}`}
            initial={{ r: 0 }}
            animate={{ r: 4.5 }}
            transition={{ delay: 0.25 + idx * 0.06 }}
            cx={pt.x}
            cy={pt.y}
            fill="#162B49"
            stroke="#FCF9F2"
            strokeWidth="2"
          />
        ))}

        {/* 維度標籤 */}
        {axes.map((axis, idx) => {
          const labelPt = getPoint(idx, 1.24);
          return (
            <g key={`lbl-${idx}`}>
              <text
                x={labelPt.x}
                y={labelPt.y - 4}
                textAnchor="middle"
                className="fill-nccu-navy text-[11px] font-bold"
              >
                {axis.label}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 10}
                textAnchor="middle"
                className="fill-nccu-burgundy text-[10px] font-mono font-bold"
              >
                {axis.raw}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
