/** 用户头像类型 */
export type AvatarType =
  | '人物01'
  | '人物02'
  | '人物03'
  | '人物04'
  | '人物05'
  | '人物06'
  | 'text'; // 文字头像

/** 用户 */
export interface User {
  id: string;
  account: string;
  username: string;
  avatarType: AvatarType;
  avatarText?: string; // 文字头像的首字母
  avatarBgColor?: string; // 文字头像背景色
  avatarImage?: string; // PNG头像URL
  createdAt: string;
  updatedAt: string;
}

/** 登录请求 */
export interface LoginRequest {
  account: string;
  password: string;
  autoLogin?: boolean;
}

/** 注册请求 */
export interface RegisterRequest {
  account: string;
  password: string;
  confirmPassword: string;
}

/** 认证响应 */
export interface AuthResponse {
  token: string;
  user: User;
}
