
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPostStatusBadge } from "../listing/MyPostCard";
import { Check, TrendingUp } from "lucide-react";
import dayjs from "dayjs";
import { RoomStatus } from "../../rooms.types";

interface PostStatusCardProps {
  status: RoomStatus;
  setStatus: (status: "HIDDEN" | "RENTED") => void;
  createdAt: string;
}

export default function PostStatusCard({
  status,
  setStatus,
  createdAt,
}: PostStatusCardProps) {
  return (
    <Card className="py-6.5">
      <CardHeader className="flex flex-row items-center justify-between px-6.5">
        <CardTitle className="text-lg font-semibold">
          Trạng thái tin
        </CardTitle>
        {getPostStatusBadge(status)}
      </CardHeader>

      <CardContent className="space-y-3 px-6.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Ngày đăng</span>
          <span className="font-semibold">
            {dayjs(createdAt).format("HH:mm, DD/MM/YYYY")}
          </span>
        </div>
        
        {status !== "RENTED" && (
          <Button 
          variant="secondary" 
          className="w-full h-auto py-3 text-primary"
          onClick={() => setStatus("RENTED")}
          >
            <Check />
            Đánh dấu là Đã cho thuê
          </Button>
        )}

        {/** 
        <Progress value={65} className="h-1.5" />
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
            <TrendingUp className="mr-1.5 size-4" />
            Đẩy tin lên đầu
          </Button>
          <Button size="sm" variant="secondary">
            Gia hạn
          </Button>
        </div>
        */}
      </CardContent>
    </Card>
  );
}