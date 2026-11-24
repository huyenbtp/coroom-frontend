# AGENTS.md — Frontend

File này hướng dẫn cho coding agent khi làm việc trong thư mục trong các phiên tiếp theo. Chỉ quét lại phần code liên quan khi thông tin tại đây không đủ hoặc có dấu hiệu đã lỗi thời.

## Công nghệ

Next.js 16 (App Router), React 19.3, TypeScript 5, Tailwind CSS 4, shadcn/ui + Radix (`src/components/ui/`), TanStack Query 5, Zustand 5, React Hook Form + Zod 4, Axios, lucide-react, dayjs.

## Giao tiếp với backend

- Base URL là `NEXT_PUBLIC_API_URL`. Mặc định dùng `src/lib/api/axios.ts`, không tạo axios instance khác.
- Interceptor response trả luôn `response.data`. Lỗi được bọc thành `ApiError` (trong `src/lib/api/api-error.ts`, có `message`, `status`).

## Quy ước code

- Văn bản hiển thị cho người dùng bằng **tiếng Việt**; tên biến/hàm/type bằng tiếng Anh.
- Component dùng PascalCase (*HomePage.tsx, *Dialog.tsx); các file còn lại ưu tiên dùng camelCase.
- Api, type dùng chung của tính năng đặt trong `features/<tên>/<tên>.(api/types).ts`.
- Sử dụng `UPPER_SNAKE_CASE` cho các hằng số dùng chung.
- UI: ưu tiên component dùng lại trong `src/components/ui/`, Tailwind tokens/class hiện có thay vì hard-code text mới.
- React Hook Form và Zod cho form và validation.
- Không thêm thư viện mới nếu không cần; hỏi người dùng trước khi cài package.
- Không tự ý thay đổi giao diện hoặc thiết kế đã có nếu không nằm trong yêu cầu.
- Không tự ý chỉnh sửa các file ngoài phạm vi task được giao.
