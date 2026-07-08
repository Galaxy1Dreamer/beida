/** 通用API响应包装 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

/** 通用API错误 */
export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}
