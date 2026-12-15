"use client";

import { useMemo, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Star,
} from "lucide-react";
import { RoomImage } from "../../rooms.types";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface RoomGalleryProps {
  data?: RoomImage[];
  title?: string;
}

export default function RoomGallery({
  data = [],
  title = "Hình ảnh phòng",
}: RoomGalleryProps) {
  const orderedImages = useMemo(() => {
    if (!data || data.length === 0) return [];
    const covers = data.filter((img) => img.isCover);
    const others = data.filter((img) => !img.isCover);
    return [...covers, ...others];
  }, [data]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (orderedImages.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-border-soft">
        <ImageWithFallback
          src=""
          alt={title}
          fallbackText="Tin đăng hiện chưa có hình ảnh phòng"
          className="h-[248px] w-full md:h-[320px]"
        />
        <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-xs">
          <Camera className="size-3.5" />0 hình ảnh
        </span>
      </div>
    );
  }

  const count = orderedImages.length;
  const safeLightboxIndex =
    lightboxIndex !== null ? Math.min(lightboxIndex, count - 1) : null;
  const activeImage =
    safeLightboxIndex !== null ? orderedImages[safeLightboxIndex] : null;

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return prev === 0 ? count - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      return prev === count - 1 ? 0 : prev + 1;
    });
  };

  const renderTile = (
    image: RoomImage,
    index: number,
    className: string,
    showMoreOverlay = false,
  ) => (
    <div
      key={image.id ?? `${image.imageUrl}-${index}`}
      onClick={() => setLightboxIndex(index)}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-2xl bg-muted",
        className,
      )}
    >
      <ImageWithFallback
        src={image.imageUrl}
        alt={`${title} - Ảnh ${index + 1}`}
        fallbackText="Không thể tải hình ảnh"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />

      {index === 0 && image.isCover && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold shadow-xs">
          <Star className="size-3 fill-primary text-primary" />
          Ảnh bìa
        </span>
      )}

      {showMoreOverlay && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/55 transition-colors group-hover:bg-black/45">
          <span className="inline-flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-xs font-bold text-foreground shadow-sm sm:text-sm">
            <ImageIcon className="size-4" />
            +{count - 5} ảnh nữa
          </span>
        </div>
      )}
    </div>
  );

  return (
    <>
      {count === 1 && (
        <div>
          {renderTile(orderedImages[0], 0, "h-[260px] w-full md:h-[380px]")}
        </div>
      )}

      {count === 2 && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {renderTile(orderedImages[0], 0, "h-[240px] w-full md:h-[360px]")}
          {renderTile(orderedImages[1], 1, "h-[240px] w-full md:h-[360px]")}
        </div>
      )}

      {count === 3 && (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:grid-rows-2">
          {renderTile(
            orderedImages[0],
            0,
            "col-span-2 row-span-2 h-[248px] w-full md:h-[368px]",
          )}
          {renderTile(orderedImages[1], 1, "h-[120px] md:h-[180px]")}
          {renderTile(orderedImages[2], 2, "h-[120px] md:h-[180px]")}
        </div>
      )}

      {count === 4 && (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2">
          {renderTile(
            orderedImages[0],
            0,
            "col-span-2 row-span-2 h-[248px] w-full md:h-[368px]",
          )}
          {renderTile(orderedImages[1], 1, "h-[120px] md:h-[180px]")}
          {renderTile(orderedImages[2], 2, "h-[120px] md:h-[180px]")}
          {renderTile(
            orderedImages[3],
            3,
            "col-span-2 h-[120px] md:h-[180px]",
          )}
        </div>
      )}

      {count >= 5 && (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2">
          {renderTile(
            orderedImages[0],
            0,
            "col-span-2 row-span-2 h-[248px] w-full md:h-[368px]",
          )}
          {renderTile(orderedImages[1], 1, "h-[120px] md:h-[180px]")}
          {renderTile(orderedImages[2], 2, "h-[120px] md:h-[180px]")}
          {renderTile(orderedImages[3], 3, "h-[120px] md:h-[180px]")}
          {renderTile(
            orderedImages[4],
            4,
            "h-[120px] md:h-[180px]",
            count > 5,
          )}
        </div>
      )}

      {/* Lightbox Dialog */}
      <Dialog
        open={safeLightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent className="flex max-h-[90vh] flex-col gap-3 p-4 sm:max-w-4xl">
          <DialogHeader className="pr-8">
            <DialogTitle className="flex flex-wrap items-center gap-2 text-base font-bold">
              <span className="truncate">{title}</span>
              {safeLightboxIndex !== null && (
                <span className="text-xs font-semibold text-muted-foreground">
                  ({safeLightboxIndex + 1}/{count})
                </span>
              )}
              {activeImage?.isCover && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                  <Star className="size-3 fill-current" />
                  Ảnh bìa
                </span>
              )}
            </DialogTitle>
          </DialogHeader>

          {activeImage && safeLightboxIndex !== null && (
            <>
              <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-xl bg-muted">
                <ImageWithFallback
                  src={activeImage.imageUrl}
                  alt={`${title} - Ảnh ${safeLightboxIndex + 1}`}
                  fallbackText="Không thể tải hình ảnh này"
                  className="max-h-[64vh] w-full object-contain"
                />

                {count > 1 && (
                  <>
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      aria-label="Ảnh trước"
                      onClick={handlePrev}
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-card/90 shadow-sm hover:bg-card"
                    >
                      <ChevronLeft className="size-5" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      aria-label="Ảnh tiếp theo"
                      onClick={handleNext}
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-card/90 shadow-sm hover:bg-card"
                    >
                      <ChevronRight className="size-5" />
                    </Button>
                  </>
                )}
              </div>

              {count > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {orderedImages.map((img, idx) => (
                    <button
                      key={img.id ?? `${img.imageUrl}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Xem ảnh ${idx + 1}`}
                      className={cn(
                        "relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all",
                        idx === safeLightboxIndex
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border-soft opacity-70 hover:opacity-100",
                      )}
                    >
                      <ImageWithFallback
                        src={img.imageUrl}
                        alt={`${title} - Thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
