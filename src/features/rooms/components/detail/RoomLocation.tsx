import { Badge } from "@/components/ui/badge";
import SectionCard from "@/components/shared/SectionCard";
import { formatFullAddress } from "@/lib/utils";
import { MapPin } from "lucide-react";

interface RoomLocationProps {
  address?: string | null;
  ward?: string | null;
  district?: string | null;
  city?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export default function RoomLocation({
  address,
  ward,
  district,
  city,
  latitude,
  longitude,
}: RoomLocationProps) {
  const fullAddress = formatFullAddress({ address, ward, district, city });

  return (
    <SectionCard title="Vị trí">
      <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-indigo-50 to-emerald-50">
        {/* Map placeholder - thay bằng Google Maps hoặc Leaflet */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-1">
          <MapPin className="size-8 fill-primary text-card" />
          <Badge className="px-4 py-1">
            Vị trí phòng
          </Badge>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <div className="flex items-start gap-2 text-sm text-accent-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0" />
          <span>{fullAddress || "Chưa cập nhật địa chỉ"}</span>
        </div>
        {latitude != null && longitude != null && (
          <p className="pl-6 text-xs text-muted-foreground">
            Tọa độ: {latitude.toFixed(6)}, {longitude.toFixed(6)}
          </p>
        )}
      </div>
    </SectionCard>
  );
}
