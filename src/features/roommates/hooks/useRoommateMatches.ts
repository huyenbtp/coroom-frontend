"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import roommateProfileApi, {
  isRoommateProfileNotFoundError,
} from "../roommates.api";
import type {
  MatchCompatibilityResponse,
  MatchRecommendationsQuery,
  PaginatedMatchRecommendations,
} from "../roommates.types";

export const roommateMatchKeys = {
  all: ["roommate-matches"] as const,
  recommendations: (query: MatchRecommendationsQuery) =>
    [...roommateMatchKeys.all, "recommendations", query] as const,
  compatibility: (profileId: string) =>
    [...roommateMatchKeys.all, "compatibility", profileId] as const,
};

export function useRoommateRecommendations(
  query: MatchRecommendationsQuery,
  enabled = true
) {
  return useQuery<PaginatedMatchRecommendations>({
    queryKey: roommateMatchKeys.recommendations(query),
    queryFn: () => roommateProfileApi.getRecommendations(query),
    enabled,
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => {
      if (isRoommateProfileNotFoundError(error)) return false;
      return failureCount < 1;
    },
  });
}

export function useMatchCompatibility(
  profileId: string | null,
  enabled = true
) {
  return useQuery<MatchCompatibilityResponse>({
    queryKey: roommateMatchKeys.compatibility(profileId ?? ""),
    queryFn: () => roommateProfileApi.getCompatibility(profileId!),
    enabled: enabled && Boolean(profileId),
    staleTime: 2 * 60 * 1000,
    retry: 1,
  });
}
