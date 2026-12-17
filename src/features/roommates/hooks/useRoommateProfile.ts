"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import roommateProfileApi, {
  isRoommateProfileNotFoundError,
} from "../roommates.api";
import type {
  CreateRoommateProfileInput,
  RoommateProfile,
  UpdateRoommateProfileInput,
} from "../roommates.types";
import { roommateMatchKeys } from "./useRoommateMatches";

export const roommateProfileKeys = {
  all: ["roommate-profiles"] as const,
  mine: () => [...roommateProfileKeys.all, "me"] as const,
};

export function useMyRoommateProfile(enabled = true) {
  return useQuery<RoommateProfile | null>({
    queryKey: roommateProfileKeys.mine(),
    queryFn: async () => {
      try {
        return await roommateProfileApi.getMine();
      } catch (error) {
        if (isRoommateProfileNotFoundError(error)) {
          return null;
        }
        throw error;
      }
    },
    enabled,
    retry: (failureCount, error) => {
      if (isRoommateProfileNotFoundError(error)) return false;
      return failureCount < 1;
    },
  });
}

export function useCreateRoommateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRoommateProfileInput) =>
      roommateProfileApi.create(payload),
    onSuccess: (created) => {
      queryClient.setQueryData(roommateProfileKeys.mine(), created);
      queryClient.invalidateQueries({ queryKey: roommateProfileKeys.all });
      queryClient.invalidateQueries({ queryKey: roommateMatchKeys.all });
    },
  });
}

export function useUpdateRoommateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateRoommateProfileInput) =>
      roommateProfileApi.updateMine(payload),
    onSuccess: (updated) => {
      queryClient.setQueryData(roommateProfileKeys.mine(), updated);
      queryClient.invalidateQueries({ queryKey: roommateProfileKeys.all });
      queryClient.invalidateQueries({ queryKey: roommateMatchKeys.all });
    },
  });
}

export function useDeleteRoommateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => roommateProfileApi.removeMine(),
    onSuccess: () => {
      queryClient.setQueryData(roommateProfileKeys.mine(), null);
      queryClient.invalidateQueries({ queryKey: roommateProfileKeys.all });
      queryClient.invalidateQueries({ queryKey: roommateMatchKeys.all });
    },
  });
}
