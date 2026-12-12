export type RegistrationRange = "7d" | "30d" | "12m";

export interface AdminStatItem {
  id: "users" | "active_rooms" | "pending_rooms" | "matched_roommates";
  label: string;
  value: number;
  badge: string;
  tone: "blue" | "lavender" | "mint" | "indigo";
}

export interface RegistrationPoint {
  label: string;
  count: number;
}

export interface UserRoleBreakdown {
  role: "SEEKER" | "LANDLORD";
  label: string;
  percentage: number;
  count: number;
  color: string;
}

export interface PendingRoomListing {
  id: string;
  title: string;
  landlordName: string;
  province: string;
  price: number;
}

export interface AdminReportItem {
  id: string;
  title: string;
  reporterName: string;
  reporterAvatar?: string;
  createdAt: string;
}
