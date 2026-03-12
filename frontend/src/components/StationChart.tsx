"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import type { DataRow } from "@/app/page";

interface Props {
  data: DataRow[];
}

export default function StationChart({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-gray-400">
        Không có dữ liệu cho trạm này
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

        <XAxis
          dataKey="timestamp"
          tick={{ fontSize: 12 }}
          tickFormatter={(value: string) => {
            const d = new Date(value);
            return d.toLocaleDateString("vi-VN", {
              day: "2-digit",
              month: "2-digit",
            });
          }}
        />

        {/* Left axis — Salinity */}
        <YAxis
          yAxisId="left"
          orientation="left"
          stroke="#6366f1"
          tick={{ fontSize: 12 }}
          label={{
            value: "Độ mặn (‰)",
            angle: -90,
            position: "insideLeft",
            style: { textAnchor: "middle", fill: "#6366f1", fontSize: 13 },
          }}
        />

        {/* Right axis — Water Level */}
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="#10b981"
          tick={{ fontSize: 12 }}
          label={{
            value: "Mực nước (m)",
            angle: 90,
            position: "insideRight",
            style: { textAnchor: "middle", fill: "#10b981", fontSize: 13 },
          }}
        />

        <Tooltip
          labelFormatter={(value: string) =>
            new Date(value).toLocaleDateString("vi-VN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          }
          contentStyle={{
            borderRadius: "0.5rem",
            border: "1px solid #e5e7eb",
          }}
        />

        <Legend verticalAlign="top" height={30} />

        <Line
          yAxisId="left"
          type="monotone"
          dataKey="salinity"
          stroke="#6366f1"
          strokeWidth={2}
          dot={data.length <= 60}
          activeDot={{ r: 5 }}
          name="Độ mặn"
        />

        <Line
          yAxisId="right"
          type="monotone"
          dataKey="water_level"
          stroke="#10b981"
          strokeWidth={2}
          dot={data.length <= 60}
          activeDot={{ r: 5 }}
          name="Mực nước"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
