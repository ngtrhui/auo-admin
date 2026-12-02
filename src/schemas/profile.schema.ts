import { z } from 'zod';

const MAX_NAME_LENGTH = 100;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 100;

export const adminProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập họ tên')
    .max(MAX_NAME_LENGTH, `Họ tên không được vượt quá ${MAX_NAME_LENGTH} ký tự`),
});

export type AdminProfileInput = z.infer<typeof adminProfileSchema>;

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().trim().min(1, 'Vui lòng nhập mật khẩu hiện tại'),
    newPassword: z
      .string()
      .trim()
      .min(1, 'Vui lòng nhập mật khẩu mới')
      .min(MIN_PASSWORD_LENGTH, `Mật khẩu phải có ít nhất ${MIN_PASSWORD_LENGTH} ký tự`)
      .max(MAX_PASSWORD_LENGTH, `Mật khẩu không được vượt quá ${MAX_PASSWORD_LENGTH} ký tự`),
    confirmPassword: z.string().trim().min(1, 'Vui lòng xác nhận mật khẩu mới'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  })
  .refine((data) => data.newPassword !== data.oldPassword, {
    message: 'Mật khẩu mới phải khác mật khẩu hiện tại',
    path: ['newPassword'],
  });

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
