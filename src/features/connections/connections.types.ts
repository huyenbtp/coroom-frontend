export type ConnectionDirection = "RECEIVED" | "SENT";

export type ConnectionStatus =
  | "PENDING"
  | "ACCEPTED"
  | "DECLINED"
  | "CANCELLED";

export interface ConnectionUser {
  id: string;
  fullName: string;
  avatarUrl?: string | null;
}

export interface RoommateConnectionItem {
  id: string;
  direction: ConnectionDirection;
  status: ConnectionStatus;
  greeting?: string;
  createdAt: string;
  respondedAt?: string;
  user: ConnectionUser;
}

export interface BlockedUserItem {
  id: string;
  blockerId: string;
  blockedId: string;
  createdAt: string;
  blockedUser: ConnectionUser;
}
