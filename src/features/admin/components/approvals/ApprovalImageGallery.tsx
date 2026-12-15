"use client";

import { useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Star,
} from "lucide-react";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { RoomImage } from "@/features/rooms/rooms.types";
import { cn } from "@/lib/utils";
import { getOrderedRoomImages } from "./approval.utils";

interface ApprovalImageGalleryProps {
  images?: RoomImage[] | null;
  title: string;
}

export function ApprovalImageGallery({
  images,
  title,
}: ApprovalImageGalleryProps) {
  const orderedImages = getOrderedRoomImages(images);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (orderedImages.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-border-soft">
        <ImageWithFallback
          src=""
          alt={title}
          fallbackText="Tin đăng hiện chưa có hình ảnh phòng"
          className="w-full h-80"
        />
        <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-xs">
          <Camera className="size-3.5" />0 hình ảnh
        </span>
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, orderedImages.length - 1);
  const activeImage = orderedImages[safeIndex];
  const hasMultiple = orderedImages.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? orderedImages.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === orderedImages.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div className="space-y-2.5">
      {/* Main Image Stage */}
      <div className="group relative h-80 w-full overflow-hidden rounded-2xl border border-border-soft bg-muted">
        <ImageWithFallback
          src={activeImage.imageUrl}
          alt={`${title} - Ảnh ${safeIndex + 1}`}
          fallbackText="Không thể tải hình ảnh này"
          onClick={() => setLightboxOpen(true)}
          className="h-full w-full cursor-zoom-in object-cover"
        />

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {activeImage.isCover && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground shadow-xs">
                <Star className="size-3 fill-current" />
                Ảnh bìa
              </span>
            )}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <span className="rounded-full bg-foreground/75 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-xs">
              {safeIndex + 1} / {orderedImages.length}
            </span>
            <Button
              type="button"
              size="icon-sm"
              variant="secondary"
              aria-label="Phóng to hình ảnh"
              onClick={() => setLightboxOpen(true)}
              className="rounded-full bg-card/90 text-foreground shadow-xs hover:bg-card"
            >
              <Expand className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        {hasMultiple && (
          <>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              aria-label="Ảnh trước"
              onClick={handlePrev}
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-card/90 text-foreground opacity-90 shadow-sm transition-opacity hover:bg-card sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              aria-label="Ảnh tiếp theo"
              onClick={handleNext}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-card/90 text-foreground opacity-90 shadow-sm transition-opacity hover:bg-card sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="size-4" />
            </Button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {orderedImages.map((img, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Xem ảnh ${idx + 1}${img.isCover ? " (Ảnh bìa)" : ""}`}
                className={cn(
                  "relative h-16 w-22 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  isActive
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border-soft opacity-75 hover:opacity-100",
                )}
              >
                <ImageWithFallback
                  src={img.imageUrl}
                  alt={`${title} - Thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
                {img.isCover && (
                  <span className="absolute bottom-1 left-1 rounded bg-primary/90 px-1.5 py-0.5 text-[9px] font-bold text-white">
                    Bìa
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="flex max-h-[90vh] flex-col gap-3 p-4 sm:max-w-4xl">
          <DialogHeader className="pr-8">
            <DialogTitle className="flex flex-wrap items-center gap-2 text-base font-bold">
              <span className="truncate">{title}</span>
              <span className="text-xs font-semibold text-muted-foreground">
                ({safeIndex + 1}/{orderedImages.length})
              </span>
              {activeImage.isCover && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                  <Star className="size-3 fill-current" />
                  Ảnh bìa
                </span>
              )}
            </DialogTitle>
          </DialogHeader>

          <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-xl bg-muted">
            <ImageWithFallback
              src={activeImage.imageUrl}
              alt={`${title} - Ảnh ${safeIndex + 1}`}
              fallbackText="Không thể tải hình ảnh này"
              className="max-h-[68vh] w-full object-contain"
            />

            {hasMultiple && (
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
        </DialogContent>
      </Dialog>
    </div>
  );
}
