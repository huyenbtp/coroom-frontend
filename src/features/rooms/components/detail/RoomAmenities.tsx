import { Check } from "lucide-react";
import { Amenity } from "../../rooms.types";
import { AMENITY_ICONS } from "@/lib/amenity-icon";

interface RoomAmenitiesProps {
  data?: Amenity[]
}

export default function RoomAmenities({
  data = [],
}: RoomAmenitiesProps) {
  if (data.length === 0) {
    return (
      <p className="text-sm italic text-muted-foreground">
        Không có tiện nghi được khai báo.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {data.map((item) => {
        const Icon = item.icon
          ? AMENITY_ICONS[item.icon]
          : undefined;

        return (
          <div
            key={item.name}
            className="flex items-center gap-3 rounded-lg bg-input px-3 py-2.5"
          >
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              {Icon ? (
                <Icon className="size-4" />
              ) : (
                <Check className="size-4" />
              )}
            </div>
            <span className="text-xs font-semibold">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}