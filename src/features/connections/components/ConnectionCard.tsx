"use client";

import dayjs from "dayjs";
import {
  Ban,
  Check,
  MessageCircle,
  MoreHorizontal,
  Quote,
  RotateCcw,
  UserMinus,
  UserRound,
  X,
} from "lucide-react";

import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn, getNameInitials } from "@/lib/utils";

import { getAvatarToneClass } from "../../roommates/roommateProfile.constants";
import type { RoommateConnectionItem } from "../connections.types";

interface ConnectionCardProps {
  item: RoommateConnectionItem;
  variant: "connected" | "request";
  onAccept?: (item: RoommateConnectionItem) => void;
  onDecline?: (item: RoommateConnectionItem) => void;
  onCancel?: (item: RoommateConnectionItem) => void;
  onMessage?: (item: RoommateConnectionItem) => void;
  onRemoveConnection?: (item: RoommateConnectionItem) => void;
  onBlock?: (item: RoommateConnectionItem) => void;
}

export default function ConnectionCard({
  item,
  variant,
  onAccept,
  onDecline,
  onCancel,
  onMessage,
  onRemoveConnection,
  onBlock,
}: ConnectionCardProps) {
  const { user, direction, greeting, createdAt, respondedAt } = item;
  const displayName = user.fullName?.trim() || "Người dùng Coroom";
  const avatarTone = getAvatarToneClass(user.id);

  const timeLabel =
    variant === "connected"
      ? `Kết nối ngày ${dayjs(respondedAt ?? createdAt).format("DD/MM/YYYY")}`
      : direction === "RECEIVED"
        ? `Nhận lúc ${dayjs(createdAt).format("HH:mm · DD/MM/YYYY")}`
        : `Đã gửi lúc ${dayjs(createdAt).format("HH:mm · DD/MM/YYYY")}`;

  return (
    <Card className="overflow-hidden rounded-2xl border border-border-soft bg-card py-0 shadow-xs transition-colors hover:border-primary/35">
      <CardContent className="flex flex-col gap-3.5 p-4 sm:p-5">
        {/* Top Row: Avatar + Full Name + Action */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {user.avatarUrl ? (
              <UserAvatar
                src={user.avatarUrl}
                fallback={displayName}
                classname="size-12 shrink-0 ring-2 ring-muted"
              />
            ) : (
              <div
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ring-2 ring-muted",
                  avatarTone
                )}
              >
                {user.fullName?.trim() ? (
                  getNameInitials(user.fullName)
                ) : (
                  <UserRound className="size-5" />
                )}
              </div>
            )}

            <div className="min-w-0">
              <h3 className="truncate text-sm font-extrabold text-foreground sm:text-base">
                {displayName}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                {timeLabel}
              </p>
            </div>
          </div>

          {/* Connected: More icon button with DropdownMenu */}
          {variant === "connected" && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Tùy chọn cho ${displayName}`}
                  className="size-9 shrink-0 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <MoreHorizontal className="size-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 rounded-xl p-1.5"
              >
                <DropdownMenuItem
                  onClick={() => onMessage?.(item)}
                  className="cursor-pointer rounded-lg py-2 font-medium"
                >
                  <MessageCircle className="mr-2 size-4 text-primary" />
                  Nhắn tin
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onRemoveConnection?.(item)}
                  className="cursor-pointer rounded-lg py-2 font-medium"
                >
                  <UserMinus className="mr-2 size-4 text-muted-foreground" />
                  Hủy kết nối
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onBlock?.(item)}
                  className="cursor-pointer rounded-lg py-2 font-medium text-destructive focus:text-destructive"
                >
                  <Ban className="mr-2 size-4" />
                  Chặn
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Request-only content: Greeting + Accept/Decline or Cancel */}
        {variant === "request" && (
          <>
            {greeting?.trim() && (
              <div className="rounded-xl border border-border-soft bg-muted/45 px-3.5 py-2.5">
                <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
                  <Quote className="size-3 text-primary" />
                  {direction === "RECEIVED"
                    ? "Lời chào"
                    : "Lời chào bạn đã gửi"}
                </p>
                <p className="text-xs leading-relaxed text-foreground sm:text-sm">
                  “{greeting.trim()}”
                </p>
              </div>
            )}

            {direction === "RECEIVED" ? (
              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onDecline?.(item)}
                  className="h-9 flex-1 rounded-xl border-border px-4 text-xs font-bold text-accent-foreground hover:border-destructive/40 hover:bg-error/50 hover:text-error-foreground sm:flex-initial"
                >
                  <X className="size-4" />
                  Từ chối
                </Button>
                <Button
                  type="button"
                  onClick={() => onAccept?.(item)}
                  className="h-9 flex-1 rounded-xl px-4 text-xs font-bold sm:flex-initial"
                >
                  <Check className="size-4" />
                  Chấp nhận
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="inline-flex items-center rounded-full bg-lavender px-2.5 py-1 text-[11px] font-bold text-primary-dark">
                  Đang chờ phản hồi
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onCancel?.(item)}
                  className="h-9 rounded-xl px-3.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" />
                  Thu hồi lời mời
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
