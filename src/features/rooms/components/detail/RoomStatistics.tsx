import SectionCard from "@/components/shared/SectionCard";
import { cn } from "cn";
import { Eye, Heart, MessageCircle } from "lucide-react";

interface RoomStatisticsProps {
  numberOfViews?: number;
  numberOfSaves?: number;
  numberOfContacts?: number;
  views?: number[];
}

export default function RoomStatistics({
  numberOfViews = 0,
  numberOfSaves = 0,
  numberOfContacts = 0,
  views = []
}: RoomStatisticsProps) {

  const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  const maxView = views ? Math.max(...views) : 0;

  return (
    <SectionCard title="Thống kê">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl p-3 text-center bg-secondary/40">
          <Eye className="mx-auto mb-1 size-4 text-primary" />
          <p className="text-lg font-bold">
            {numberOfViews}
          </p>
          <p className="text-xs text-accent-foreground">Lượt xem</p>
        </div>

        <div className="rounded-xl p-3 text-center bg-purple/20">
          <Heart className="mx-auto mb-1 size-4 text-purple-500" />
          <p className="text-lg font-bold">
            {numberOfSaves}
          </p>
          <p className="text-xs text-accent-foreground">Lượt lưu</p>
        </div>

        <div className="rounded-xl p-3 text-center bg-mint/40">
          <MessageCircle className="mx-auto mb-1 size-4 text-success1" />
          <p className="text-lg font-bold">
            {numberOfContacts}
          </p>
          <p className="text-xs text-accent-foreground">Liên hệ</p>
        </div>
      </div>

      <div className="mt-5 flex h-40 items-end justify-between gap-2">
        {views.map((value, index) => (
          <div
            key={days[index]}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <div
              className={cn(
                "w-full max-w-8.5 rounded-t-sm",
                index === 5 ? "bg-primary" : "bg-primary-soft/50"
              )}
              style={{
                height: `${(value / maxView) * 75}%`,
              }}
            />
            <span className="text-xs text-accent-foreground">
              {days[index]}
            </span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}