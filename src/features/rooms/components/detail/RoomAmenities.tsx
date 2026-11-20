import SectionCard from "@/components/shared/SectionCard";
import { Amenity } from "../../rooms.types";
import { AMENITY_ICONS } from "@/lib/amenity-icon";

interface RoomAmenitiesProps {
  data?: Amenity[]
}

export default function RoomAmenities({
  data = [],
}: RoomAmenitiesProps) {
  return (
    <SectionCard title="Tiện nghi">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {data.map((item) => {
          const Icon = AMENITY_ICONS[item.icon];

          return (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-lg bg-input px-3 py-2.5"
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="size-4" />
              </div>
              <span className="text-xs font-medium">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}