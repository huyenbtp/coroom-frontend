import type {
  BlockedUserItem,
  RoommateConnectionItem,
} from "../connections.types";

export const MOCK_CURRENT_USER_ID = "user-current-01";

export const MOCK_ROOMMATE_CONNECTIONS: RoommateConnectionItem[] = [
  // --- TẤT CẢ KẾT NỐI (ACCEPTED) ---
  {
    id: "conn-acc-01",
    direction: "RECEIVED",
    status: "ACCEPTED",
    greeting:
      "Chào bạn! Mình đang có sẵn danh sách 3 phòng đẹp ở Phú Nhuận, kết nối để mình gửi bạn xem thử nha!",
    createdAt: "2026-12-15T13:20:00+07:00",
    respondedAt: "2026-12-15T15:00:00+07:00",
    user: {
      id: "user-acc-01",
      fullName: "Hoàng Gia Hân",
      avatarUrl: null,
    },
  },
  {
    id: "conn-acc-02",
    direction: "SENT",
    status: "ACCEPTED",
    greeting:
      "Chào Tuấn! Mình thấy tụi mình cùng tìm khu vực Quận 7 và có thói quen sinh hoạt khá giống nhau.",
    createdAt: "2026-12-11T17:10:00+07:00",
    respondedAt: "2026-12-11T21:30:00+07:00",
    user: {
      id: "user-acc-02",
      fullName: "Ngô Anh Tuấn",
      avatarUrl: null,
    },
  },
  {
    id: "conn-acc-03",
    direction: "RECEIVED",
    status: "ACCEPTED",
    greeting:
      "Hi bạn, mình thấy hai đứa đều thích nấu ăn và ưu tiên sự yên tĩnh buổi tối. Kết nối để tụi mình tìm phòng chung nhé!",
    createdAt: "2026-12-08T10:05:00+07:00",
    respondedAt: "2026-12-08T14:25:00+07:00",
    user: {
      id: "user-acc-03",
      fullName: "Đỗ Phương Thảo",
      avatarUrl: null,
    },
  },
  {
    id: "conn-acc-04",
    direction: "SENT",
    status: "ACCEPTED",
    greeting:
      "Chào Nam, tụi mình kết nối để trao đổi thêm về lịch đi xem phòng tuần này nhé!",
    createdAt: "2026-12-05T09:15:00+07:00",
    respondedAt: "2026-12-05T12:00:00+07:00",
    user: {
      id: "user-acc-04",
      fullName: "Phan Hải Nam",
      avatarUrl: null,
    },
  },

  // --- LỜI MỜI KẾT NỐI: ĐÃ NHẬN (PENDING) ---
  {
    id: "conn-rec-01",
    direction: "RECEIVED",
    status: "PENDING",
    greeting:
      "Chào bạn! Mình thấy hai tụi mình cùng tìm phòng khu vực Bình Thạnh, ngân sách và giờ giấc sinh hoạt cũng rất khớp. Nếu được tụi mình trao đổi thêm để tìm phòng chung nhé!",
    createdAt: "2026-12-19T09:30:00+07:00",
    user: {
      id: "user-rec-01",
      fullName: "Nguyễn Minh Anh",
      avatarUrl: null,
    },
  },
  {
    id: "conn-rec-02",
    direction: "RECEIVED",
    status: "PENDING",
    greeting:
      "Hi bạn! Mình đang ngắm vài căn hộ dịch vụ 2 phòng ngủ gần Cầu Giấy, chi phí chia đôi khoảng 3 triệu/người. Bạn có muốn đi xem phòng cùng mình cuối tuần này không?",
    createdAt: "2026-12-18T20:15:00+07:00",
    user: {
      id: "user-rec-02",
      fullName: "Trần Quốc Bảo",
      avatarUrl: null,
    },
  },
  {
    id: "conn-rec-03",
    direction: "RECEIVED",
    status: "PENDING",
    greeting:
      "Chào bạn, mình thấy hồ sơ của bạn rất hợp vibe với mình, đặc biệt là tiêu chí không hút thuốc và thích sự gọn gàng. Kết nối để trò chuyện thêm nhé!",
    createdAt: "2026-12-17T16:40:00+07:00",
    user: {
      id: "user-rec-03",
      fullName: "Lê Thảo Vy",
      avatarUrl: null,
    },
  },

  // --- LỜI MỜI KẾT NỐI: ĐÃ GỬI (PENDING) ---
  {
    id: "conn-sent-01",
    direction: "SENT",
    status: "PENDING",
    greeting:
      "Chào Linh! Mình thấy tụi mình trùng cả khu vực, ngân sách lẫn thói quen dậy sớm. Mình rất muốn trao đổi thêm về dự định thuê phòng đầu tháng sau nhé!",
    createdAt: "2026-12-19T08:10:00+07:00",
    user: {
      id: "user-sent-01",
      fullName: "Võ Khánh Linh",
      avatarUrl: null,
    },
  },
  {
    id: "conn-sent-02",
    direction: "SENT",
    status: "PENDING",
    greeting:
      "Chào bạn, mình cũng đang tìm phòng cùng khu vực và tầm ngân sách 2–3 triệu. Kết nối để tụi mình bàn thêm về lịch đi xem phòng nhé!",
    createdAt: "2026-12-17T14:05:00+07:00",
    user: {
      id: "user-sent-02",
      fullName: "Đặng Minh Khoa",
      avatarUrl: null,
    },
  },
];

export const MOCK_BLOCKED_USERS: BlockedUserItem[] = [
  {
    id: "blk-01",
    blockerId: MOCK_CURRENT_USER_ID,
    blockedId: "user-blk-01",
    createdAt: "2026-12-10T18:05:00+07:00",
    blockedUser: {
      id: "user-blk-01",
      fullName: "Phạm Đức Huy",
      avatarUrl: null,
    },
  },
  {
    id: "blk-02",
    blockerId: MOCK_CURRENT_USER_ID,
    blockedId: "user-blk-02",
    createdAt: "2026-12-06T09:40:00+07:00",
    blockedUser: {
      id: "user-blk-02",
      fullName: "Bùi Tiến Dũng",
      avatarUrl: null,
    },
  },
];
