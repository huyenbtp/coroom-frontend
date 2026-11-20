import { ImageIcon } from "lucide-react";
import { RoomImage } from "../../rooms.types";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { Button } from "@/components/ui/button";

interface RoomGalleryProps {
  data?: RoomImage[]
}

export default function RoomGallery({
  data = []
}: RoomGalleryProps) {
  const handleViewImage = () => {

  };

  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2">
      <div
        onClick={handleViewImage}
        className="relative cursor-pointer col-span-2 row-span-2 w-full h-[248px] overflow-hidden rounded-2xl md:h-[368px]"
      >
        <ImageWithFallback
          src={data[0].imageUrl}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-card px-3 py-1 text-xs font-semibold">
          Ảnh bìa
        </span>
      </div>

      <div className="h-[120px] cursor-pointer rounded-2xl overflow-hidden md:h-[180px]">
        <ImageWithFallback
          src={data[1].imageUrl}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-[120px] cursor-pointer rounded-2xl overflow-hidden md:h-[180px]">
        <ImageWithFallback
          src={data[2].imageUrl}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-[120px] cursor-pointer rounded-2xl overflow-hidden md:h-[180px]">
        <ImageWithFallback
          src={data[3].imageUrl}
          className="w-full h-full object-cover"
        />
      </div>

      {data.length > 5 && (
        <div className="relative h-[120px] cursor-pointer rounded-2xl overflow-hidden md:h-[180px]">
          <ImageWithFallback
            src={data[4].imageUrl}
            className="w-full h-full object-cover"
          />
          {data.length > 6 && (
            <Button
              className="absolute top-0 h-full w-full bg-black/60 hover:bg-black/50"
            >
              <ImageIcon className="mr-2 size-5" />
              Xem tất cả ảnh
            </Button>
          )}
        </div>
      )}

    </div>
  );
}