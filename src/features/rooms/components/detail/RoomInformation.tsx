
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { getRoomTypeLabel } from "../listing/RoomsFilter";
import { RoomType } from "../../rooms.types";

interface RoomInformationProps {
  data: {
    publicId: string;
    type: RoomType;
    price: number;
    area: number;
    maxOccupants: number;
    allowSmoking: boolean;
    allowPets: boolean;
  };
}
export default function RoomInformation({
  data
}: RoomInformationProps) {
  const information = [
    {
      label: "Mã tin",
      value: `#${data.publicId}`,
    },
    {
      label: "Danh mục",
      value: getRoomTypeLabel(data.type) ?? data.type,
    },
    {
      label: "Giá thuê",
      value: `${formatPrice(data.price)}đ/tháng`,
    },
    {
      label: "Diện tích",
      value: `${data.area} m²`,
    },
    {
      label: "Số người tối đa",
      value:
        data.maxOccupants !== undefined && data.maxOccupants !== null
          ? `${data.maxOccupants} người`
          : "—",
    },
    {
      label: "Hút thuốc",
      value:
        data.allowSmoking === undefined
          ? "—"
          : data.allowSmoking
            ? "Có thể"
            : "Không",
    },
    {
      label: "Nuôi thú cưng",
      value:
        data.allowPets === undefined
          ? "—"
          : data.allowPets
            ? "Có thể"
            : "Không",
    },
  ];

  return (
    <Card className="py-6.5">
      <CardContent className="px-6.5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {information.map((item) => (
          <div key={item.label} className="space-y-1">
            <p className="text-xs text-accent-foreground">
              {item.label}
            </p>
            <p className="text-sm font-semibold">
              {item.value}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}