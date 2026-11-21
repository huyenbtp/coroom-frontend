"use client";

import { useQuery } from "@tanstack/react-query";

import amenityApi from "../amenities.api";

export function useAmenities() {
  return useQuery({
    queryKey: ["amenities"],
    queryFn: amenityApi.list,
    staleTime: Infinity, // danh mục ít thay đổi
  });
}
