import { Building2, Clock, HeartHandshake, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminStatItem } from "../../admin.types";
import { Badge } from "@/components/ui/badge";

interface AdminStatsGridProps {
  data: AdminStatItem[];
}

const STAT_ICON_MAP: Record<
  AdminStatItem["id"],
  React.ComponentType<{ className?: string }>
> = {
  users: Users,
  active_rooms: Building2,
  pending_rooms: Clock,
  matched_roommates: HeartHandshake,
};

const STAT_TONE_CLASS_MAP: Record<AdminStatItem["tone"], string> = {
  blue: "bg-secondary text-primary",
  lavender: "bg-lavender text-[#6347D9]",
  mint: "bg-mint text-success-foreground",
  indigo: "bg-muted text-primary",
};

export function AdminStatsGrid({ data }: AdminStatsGridProps) {
  return (
    <section
      aria-label="Chỉ số tổng quan"
      className="grid gap-3 sm:gap-5 grid-cols-2 xl:grid-cols-4"
    >
      {data.map((item) => {
        const Icon = STAT_ICON_MAP[item.id];
        return (
          <div
            key={item.id}
            className="relative flex flex-col gap-3 rounded-[28px] border border-border-soft bg-card p-4 sm:p-5"
          >
            <div>
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-lg",
                  STAT_TONE_CLASS_MAP[item.tone]
                )}
              >
                <Icon className="size-5" />
              </div>

              <div className="mt-4 text-2xl leading-[1.1] font-extrabold tracking-[-1px]">
                {item.value.toLocaleString("vi-VN")}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-accent-foreground">
                {item.label}
              </div>
            </div>

            <Badge className="sm:absolute sm:top-5 sm:right-5 mt-auto bg-mint font-bold text-success-foreground">
              {item.badge}
            </Badge>
          </div>
        );
      })}
    </section>
  );
}
