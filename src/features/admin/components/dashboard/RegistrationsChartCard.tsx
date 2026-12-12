"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { MOCK_REGISTRATIONS_BY_RANGE } from "../../admin.mock";
import { RegistrationRange } from "../../admin.types";

const RANGE_OPTIONS: { value: RegistrationRange; label: string }[] = [
  { value: "7d", label: "7 ngày" },
  { value: "30d", label: "30 ngày" },
  { value: "12m", label: "12 tháng" },
];

export function RegistrationsChartCard() {
  const [range, setRange] = useState<RegistrationRange>("7d");
  const data = MOCK_REGISTRATIONS_BY_RANGE[range];

  return (
    <div className="rounded-[28px] border border-border-soft bg-card p-6 sm:p-[26px]">
      <div className="mb-4 flex flex-wrap justify-between gap-3">
          <h2 className="text-xl font-extrabold text-foreground">
            Đăng ký mới
          </h2>

        <div
          role="tablist"
          aria-label="Chọn khoảng thời gian"
          className="flex gap-1 rounded-full bg-[#F0F3FF] p-1 text-[13px] font-semibold"
        >
          {RANGE_OPTIONS.map((option) => {
            const isActive = option.value === range;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setRange(option.value)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 transition-all",
                  isActive
                    ? "bg-card text-foreground shadow-xs"
                    : "text-accent-foreground hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 12, right: 12, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="adminRegistrationsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F6BED" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#4F6BED" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="#E3E8F5"
              strokeDasharray="0"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#46506E", fontSize: 12, fontWeight: 600 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#5A6585", fontSize: 12 }}
              width={48}
            />
            <Tooltip
              cursor={{ stroke: "#4F6BED", strokeWidth: 1, strokeDasharray: "4 4" }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const value = Number(payload[0].value ?? 0);
                return (
                  <div className="rounded-2xl border border-border-soft bg-card px-3.5 py-2.5 shadow-md">
                    <div className="text-xs font-semibold text-accent-foreground">
                      {label}
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-primary">
                      {value.toLocaleString("vi-VN")} đăng ký mới
                    </div>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#4F6BED"
              strokeWidth={3}
              fill="url(#adminRegistrationsFill)"
              activeDot={{
                r: 5,
                fill: "#4F6BED",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
