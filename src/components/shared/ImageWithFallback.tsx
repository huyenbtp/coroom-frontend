"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

export interface ImageWithFallbackProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: React.ReactNode;
  fallbackText?: string;
}

export function ImageWithFallback({
  src,
  alt,
  style,
  className,
  onError,
  onClick,
  fallback,
  fallbackText,
  ...rest
}: ImageWithFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string | Blob | undefined>(
    undefined,
  );

  const normalizedSrc = typeof src === "string" ? src.trim() : src;
  const shouldShowFallback = !normalizedSrc || failedSrc === normalizedSrc;

  const handleError: React.ReactEventHandler<HTMLImageElement> = (event) => {
    setFailedSrc(normalizedSrc);
    onError?.(event);
  };

  if (shouldShowFallback) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackText || "Không có hình ảnh"}
        onClick={
          onClick as unknown as React.MouseEventHandler<HTMLDivElement>
        }
        className={cn(
          "flex flex-col items-center justify-center overflow-hidden bg-muted text-center text-muted-foreground select-none",
          className,
        )}
        style={style}
        data-original-url={typeof src === "string" ? src : undefined}
      >
        {fallback ?? (
          <>
            <img
              src={ERROR_IMG_SRC}
              alt={alt || "Error loading image"}
              className="pointer-events-none max-h-[55%] max-w-[55%] object-contain opacity-60"
              draggable={false}
            />
            {fallbackText && (
              <span className="mt-1.5 px-3 text-xs font-medium text-muted-foreground">
                {fallbackText}
              </span>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={normalizedSrc}
      alt={alt ?? ""}
      className={className}
      style={style}
      onClick={onClick}
      onError={handleError}
      {...rest}
    />
  );
}
