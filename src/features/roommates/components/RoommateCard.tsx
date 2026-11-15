import { UserAvatar } from "@/components/shared/UserAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Roommate } from "@/features/roommates/roommates.types";
import { cn } from "cn";
import { useRouter } from "next/navigation";

interface RoommateCardProps {
  data: Roommate;
  size?: "sm" | "md" | "lg";
}

export function RoommateCard({
  data,
  size = "md"
}: RoommateCardProps) {
  const router = useRouter();

  const handleConnect = () => {
    //TODO: logic kết nối roommate
  }

  if (size === "sm") return (
    <Card
      className="overflow-hidden transition hover:-translate-y-1 hover:shadow-md rounded-md"
    >
      <CardContent className="">
        <div className="flex items-center gap-4 mb-4">
          <UserAvatar
            src={data.avatarUrl}
            fallback={data.name[0].toUpperCase()}
            classname="size-12 sm:size-14"
          />
          <div className="flex flex-col flex-1">
            <span className="font-bold">
              {data.name}
            </span>
            <span className="text-accent-foreground text-xs sm:text-sm">
              {data.occupation}
            </span>
          </div>
          <strong className="text-xl text-primary">[{data.score}%]</strong>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 text-xs md:text-[13px] font-semibold">
          <span className="bg-secondary py-1 px-3 rounded-full">
            {data.preferences[0]}
          </span>
          <span className="bg-lavender py-1 px-3 rounded-full">
            {data.preferences[1]}
          </span>
          <span className="bg-mint py-1 px-3 rounded-full">
            {data.preferences[2]}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => handleConnect()}
            className="flex-1 py-5 font-bold text-base rounded-md"
          >
            Kết nối
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push(`/roommates/${data.id}`)}
            className="flex-1 py-5 font-bold text-base rounded-md"
          >
            Xem hồ sơ
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}