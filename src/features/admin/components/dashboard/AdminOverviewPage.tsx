"use client";

import { useMemo, useState } from "react";
import { useAuthStore } from "@/stores/auth.store";
import {
  MOCK_ADMIN_PROFILE,
  MOCK_ADMIN_REPORTS,
  MOCK_ADMIN_STATS,
  MOCK_PENDING_LISTINGS,
  MOCK_USER_ROLES,
} from "../../admin.mock";
import { PendingRoomListing } from "../../admin.types";
import { AdminReportsCard } from "./AdminReportsCard";
import { AdminStatsGrid } from "./AdminStatsGrid";
import { PendingListingsCard } from "./PendingListingsCard";
import { RegistrationsChartCard } from "./RegistrationsChartCard";
import { UserRolesChartCard } from "./UserRolesChartCard";

export function AdminOverviewPage() {
  const { user } = useAuthStore();

  const adminName = user?.fullName || MOCK_ADMIN_PROFILE.fullName;

  return (
    <div className="space-y-3 sm:space-y-5">
      <div >
        <h1 className="text-2xl font-extrabold tracking-[-1px] text-foreground sm:text-[34px]">
          Xin chào, <span className="text-primary">{adminName}</span>
        </h1>
        <p className="mt-1 text-sm text-accent-foreground sm:text-base">
          Tổng quan hoạt động của coroom hôm nay.
        </p>
      </div>

      <AdminStatsGrid data={MOCK_ADMIN_STATS} />

      <div className="grid grid-cols-1 gap-3 sm:gap-5 xl:grid-cols-[2fr_1fr]">
        <RegistrationsChartCard />
        <UserRolesChartCard
          data={MOCK_USER_ROLES}
        />
        <PendingListingsCard
          data={MOCK_PENDING_LISTINGS}
        />
        <AdminReportsCard
          data={MOCK_ADMIN_REPORTS}
        />
      </div>
    </div>
  );
}
