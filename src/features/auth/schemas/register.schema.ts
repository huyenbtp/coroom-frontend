import { z } from "zod";

// Số điện thoại Việt Nam: 10 số, bắt đầu bằng 0 (ví dụ 0912345678)
const vnPhoneRegex = /^0\d{9}$/;

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập họ tên")
      .min(4, "Họ tên tối thiểu 4 ký tự")
      .max(100, "Họ tên tối đa 100 ký tự"),
    email: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập email")
      .email("Email không hợp lệ"),
    phone: z
      .string()
      .trim()
      .min(1, "Vui lòng nhập số điện thoại")
      .regex(vnPhoneRegex, "Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0)"),
    password: z
      .string()
      .min(1, "Vui lòng nhập mật khẩu")
      .min(6, "Mật khẩu tối thiểu 6 ký tự"),
    //.regex(/[A-Za-z]/, "Mật khẩu phải có ít nhất một chữ cái")
    //.regex(/\d/, "Mật khẩu phải có ít nhất một chữ số"),
    confirmPassword: z
      .string()
      .min(1, "Vui lòng xác nhận mật khẩu"),
    role: z.enum(["SEEKER", "LANDLORD"], "Vui lòng chọn vai trò"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

// Payload gửi lên API, bỏ confirmPassword
export type RegisterPayload = Omit<RegisterInput, "confirmPassword">;