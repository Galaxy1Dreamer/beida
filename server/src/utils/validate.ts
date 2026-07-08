import { z } from 'zod';

export const loginSchema = z.object({
  account: z.string().min(1, '请输入账号'),
  password: z.string().min(6, '密码至少6位').max(30, '密码最多30位'),
  autoLogin: z.boolean().optional(),
});

export const registerSchema = z.object({
  account: z.string().email('请输入有效的邮箱'),
  password: z.string().min(6, '密码至少6位').max(30, '密码最多30位'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: '两次密码不一致',
  path: ['confirmPassword'],
});

export const createCommentSchema = z.object({
  content: z.string().min(1, '内容不能为空'),
});

export const updatePositionSchema = z.object({
  positionX: z.number(),
  positionY: z.number(),
  rotation: z.number(),
  backBarRotation: z.number(),
});
