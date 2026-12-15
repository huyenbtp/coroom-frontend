"use client";

import Link from "next/link";
import dayjs from "dayjs";
import {
  BadgeCheck,
  Building2,
  CalendarClock,
  Mail,
  Phone,
} from "lucide-react";
import SectionCard from "@/components/shared/SectionCard";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { getNameInitials } from "@/lib/utils";
import type { AdminUser } from "../../../admin.types";

interface AdminRoomLandlordCardProps {
  landlordId: string;
  posterNameSnapshot: string;
  posterAvatarSnapshot?: string | null;
  landlord?: AdminUser;
  isLoadingLandlord?: boolean;
}

export function AdminRoomLandlordCard({
  landlordId,
  posterNameSnapshot,
  posterAvatarSnapshot,
  landlord,
  isLoadingLandlord,
}: AdminRoomLandlordCardProps) {
  const displayName = landlord?.fullName || posterNameSnapshot || "Chủ trọ";
  const avatarSrc = posterAvatarSnapshot || landlord?.avatarUrl || "";

  return (
    <SectionCard title="Thông tin người đăng">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <UserAvatar
            src={avatarSrc}
            fallback={getNameInitials(displayName)}
            classname="size-12 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="truncate text-sm font-bold text-foreground">
              {displayName}
            </p>
            <p className="text-xs text-muted-foreground">Chủ tin đăng</p>
          </div>
        </div>

        <div className="space-y-2 border-t border-border-soft pt-3 text-sm">
          {isLoadingLandlord && !landlord ? (
            <div className="space-y-2">
              <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
            </div>
          ) : (
            <>
              {landlord?.email && (
                <div className="flex items-center gap-2 text-accent-foreground">
                  <Mail className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{landlord.email}</span>
                </div>
              )}

              {landlord?.phone && (
                <div className="flex items-center gap-2 text-accent-foreground">
                  <Phone className="size-4 shrink-0 text-muted-foreground" />
                  <span>{landlord.phone}</span>
                </div>
              )}

              {landlord?.createdAt && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarClock className="size-3.5 shrink-0" />
                  <span>
                    Tham gia từ {dayjs(landlord.createdAt).format("DD/MM/YYYY")}
                  </span>
                </div>
              )}

              {!landlord?.email && !landlord?.phone && (
                <p className="text-xs italic text-muted-foreground">
                  Chưa có thông tin liên hệ chi tiết.
                </p>
              )}
            </>
          )}
        </div>

        <Button
          asChild
          variant="outline"
          className="h-auto w-full gap-2 py-2.5 font-semibold"
        >
          <Link href={`/admin/rooms?landlordId=${landlordId}`}>
            <Building2 className="size-4" />
            Xem tất cả tin của người này
          </Link>
        </Button>
      </div>
    </SectionCard>
  );
}
