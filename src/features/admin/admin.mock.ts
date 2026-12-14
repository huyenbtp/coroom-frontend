import {
  AdminReportItem,
  AdminStatItem,
  PendingRoomListing,
  RegistrationPoint,
  RegistrationRange,
  UserRoleBreakdown,
} from "./admin.types";

export const MOCK_ADMIN_PROFILE = {
  fullName: "Nguyễn Minh Anh",
  roleLabel: "Quản trị viên",
  avatarFallback: "MA",
};

export const MOCK_ADMIN_STATS: AdminStatItem[] = [
  {
    id: "users",
    label: "Tổng người dùng",
    value: 12480,
    badge: "+12,4%",
    tone: "blue",
  },
  {
    id: "active_rooms",
    label: "Tin đăng đang hiển thị",
    value: 1842,
    badge: "+8,2%",
    tone: "lavender",
  },
  {
    id: "pending_rooms",
    label: "Tin chờ duyệt",
    value: 18,
    badge: "4 tin mới",
    tone: "mint",
  },
  {
    id: "matched_roommates",
    label: "Cặp roommate",
    value: 634,
    badge: "+18,6%",
    tone: "indigo",
  },
];

export const MOCK_REGISTRATIONS_BY_RANGE: Record<
  RegistrationRange,
  RegistrationPoint[]
> = {
  "7d": [
    { label: "T2", count: 48 },
    { label: "T3", count: 62 },
    { label: "T4", count: 55 },
    { label: "T5", count: 84 },
    { label: "T6", count: 76 },
    { label: "T7", count: 108 },
    { label: "CN", count: 126 },
  ],
  "30d": [
    { label: "Tuần 1", count: 310 },
    { label: "Tuần 2", count: 385 },
    { label: "Tuần 3", count: 442 },
    { label: "Tuần 4", count: 559 },
  ],
  "12m": [
    { label: "T1", count: 620 },
    { label: "T2", count: 710 },
    { label: "T3", count: 840 },
    { label: "T4", count: 790 },
    { label: "T5", count: 930 },
    { label: "T6", count: 1050 },
    { label: "T7", count: 1180 },
    { label: "T8", count: 1340 },
    { label: "T9", count: 1490 },
    { label: "T10", count: 1260 },
    { label: "T11", count: 1410 },
    { label: "T12", count: 1580 },
  ],
};

export const MOCK_USER_ROLES: UserRoleBreakdown[] = [
  {
    role: "SEEKER",
    label: "Seeker",
    percentage: 68,
    count: 8486,
    color: "#4F6BED",
  },
  {
    role: "LANDLORD",
    label: "Landlord",
    percentage: 32,
    count: 3994,
    color: "#8EDBC3",
  },
];

export const MOCK_PENDING_LISTINGS: PendingRoomListing[] = [
  {
    id: "room-pending-1",
    publicId: "000001",
    title: "Studio ban công thoáng gần ĐH Bách Khoa",
    landlordName: "Trần Quốc Bảo",
    province: "Tp. Hồ Chí Minh",
    price: 4800000,
  },
  {
    id: "room-pending-2",
    publicId: "000002",
    title: "Phòng khép kín full nội thất ngõ 68 Cầu Giấy",
    landlordName: "Lê Thị Thu Hà",
    province: "Tp. Hồ Chí Minh",
    price: 3900000,
  },
  {
    id: "room-pending-3",
    publicId: "000003",
    title: "Căn hộ mini 2 ngủ chia sẻ roommate",
    landlordName: "Phạm Đức Mạnh",
    province: "Tp. Hồ Chí Minh",
    price: 5500000,
  },
  {
    id: "room-pending-4",
    publicId: "000004",
    title: "Phòng trọ mới xây có thang máy & hầm xe",
    landlordName: "Nguyễn Hoàng Nam",
    province: "Tp. Hồ Chí Minh",
    price: 4200000,
  },
];

export const MOCK_ADMIN_REPORTS: AdminReportItem[] = [
  {
    id: "report-1",
    title: "Tin đăng sai giá thực tế khi liên hệ xem phòng",
    reporterName: "Vũ Minh Khôi",
    createdAt: "2026-11-14T09:32:04",
  },
  {
    id: "report-2",
    title: "Nghi ngờ tài khoản đăng tin trùng lặp nhiều lần",
    reporterName: "Đỗ Lan Phương",
    createdAt: "2026-11-14T10:32:04",
  },
  {
    id: "report-3",
    title: "Yêu cầu hỗ trợ xác minh giấy tờ chủ trọ",
    reporterName: "Hoàng Gia Huy",
    createdAt: "2026-11-14T11:32:04",
  },
];
