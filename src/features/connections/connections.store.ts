import { create } from "zustand";

import type {
  BlockedUserItem,
  ConnectionUser,
  RoommateConnectionItem,
} from "./connections.types";
import {
  MOCK_BLOCKED_USERS,
  MOCK_CURRENT_USER_ID,
  MOCK_ROOMMATE_CONNECTIONS,
} from "./components/roommateConnections.mock";

interface ConnectionsState {
  connections: RoommateConnectionItem[];
  blockedUsers: BlockedUserItem[];
  acceptRequest: (connectionId: string) => void;
  declineRequest: (connectionId: string) => void;
  cancelSentRequest: (connectionId: string) => void;
  removeConnection: (connectionId: string) => void;
  blockUser: (targetUser: ConnectionUser) => void;
  unblockUser: (blockedId: string) => void;
}

export const useConnectionsStore = create<ConnectionsState>((set) => ({
  connections: MOCK_ROOMMATE_CONNECTIONS,
  blockedUsers: MOCK_BLOCKED_USERS,

  acceptRequest: (connectionId) =>
    set((state) => ({
      connections: state.connections.map((item) =>
        item.id === connectionId
          ? {
              ...item,
              status: "ACCEPTED",
              respondedAt: new Date().toISOString(),
            }
          : item
      ),
    })),

  declineRequest: (connectionId) =>
    set((state) => ({
      connections: state.connections.filter((item) => item.id !== connectionId),
    })),

  cancelSentRequest: (connectionId) =>
    set((state) => ({
      connections: state.connections.filter((item) => item.id !== connectionId),
    })),

  removeConnection: (connectionId) =>
    set((state) => ({
      connections: state.connections.filter((item) => item.id !== connectionId),
    })),

  blockUser: (targetUser) =>
    set((state) => {
      const alreadyBlocked = state.blockedUsers.some(
        (entry) => entry.blockedId === targetUser.id
      );

      const nextBlockedUsers = alreadyBlocked
        ? state.blockedUsers
        : [
            {
              id: `blk-${Date.now()}`,
              blockerId: MOCK_CURRENT_USER_ID,
              blockedId: targetUser.id,
              createdAt: new Date().toISOString(),
              blockedUser: targetUser,
            },
            ...state.blockedUsers,
          ];

      return {
        connections: state.connections.filter(
          (item) => item.user.id !== targetUser.id
        ),
        blockedUsers: nextBlockedUsers,
      };
    }),

  unblockUser: (blockedId) =>
    set((state) => ({
      blockedUsers: state.blockedUsers.filter(
        (entry) => entry.blockedId !== blockedId
      ),
    })),
}));
