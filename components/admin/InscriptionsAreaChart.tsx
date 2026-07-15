"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface PointData {
  date: string;
  inscriptions: number;
}

export function InscriptionsAreaChart({ data }: { data: PointData[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-gray-400">
        Aucune inscription enregistrée pour le moment.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#E5B22A" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#E5B22A" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#9ca3af" }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #e5e7eb",
            fontSize: 13,
          }}
        />
        <Area
          type="monotone"
          dataKey="inscriptions"
          stroke="#E5B22A"
          strokeWidth={2.5}
          fill="url(#colorGold)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}