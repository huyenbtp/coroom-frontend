"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { UserRoleBreakdown } from "../../admin.types";

interface UserRolesChartCardProps {
  data: UserRoleBreakdown[];
}

export function UserRolesChartCard({ data }: UserRolesChartCardProps) {
  const totalUsers = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="flex flex-col rounded-[28px] border border-border-soft bg-card p-6 sm:p-[26px]">
      <h2 className="text-xl font-extrabold text-foreground">
        Vai trò người dùng
      </h2>
      <p className="mt-1 text-[13px] text-accent-foreground">
        Tỷ lệ người tìm phòng và chủ trọ
      </p>

      <div className="relative my-3 flex h-[184px] items-center justify-center">
        <div className="flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold">
            {totalUsers.toLocaleString("vi-VN")}
          </span>
          <span className="text-[11px] font-semibold text-accent-foreground">
            tài khoản
          </span>
        </div>
        <ResponsiveContainer width="100%" height="100%" className="absolute inset-0">
          <PieChart>
            <Pie
              data={data}
              dataKey="percentage"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={76}
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
              cornerRadius={8}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.role} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const item = payload[0].payload as UserRoleBreakdown;
                return (
                  <div className="rounded-2xl border border-border-soft bg-card px-3.5 py-2.5 shadow-md">
                    <div className="text-xs font-bold">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs text-accent-foreground">
                      {item.count.toLocaleString("vi-VN")} tài khoản ({item.percentage}%)
                    </div>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        {data.map((item) => (
          <div
            key={item.role}
            className="flex items-center gap-2.5 text-sm font-semibold text-foreground"
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="flex-1 truncate">{item.label}</span>
            <span className="font-bold">{item.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
