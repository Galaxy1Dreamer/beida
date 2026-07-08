import type { User } from './user';

/** 卡片背景类型 */
export type CardColorVariant =
  | 'purple'
  | 'green'
  | 'blue'
  | 'pinkGradient'
  | 'yellowGradient'
  | 'orangeGradient';

/** 卡片后色条颜色 */
export type BackBarColorVariant =
  | 'orange'
  | 'blue'
  | 'yellow'
  | 'violet'
  | 'cyan';

/** 评论卡片位置 */
export interface CardPosition {
  x: number;
  y: number;
  rotation: number;
  backBarRotation: number;
}

/** 评论 */
export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string; // 富文本HTML
  cardColor: CardColorVariant;
  backBarColor: BackBarColorVariant;
  positionX: number;
  positionY: number;
  rotation: number;
  backBarRotation: number;
  likeCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
}

/** 创建评论请求 */
export interface CreateCommentRequest {
  content: string;
}

/** 更新评论位置请求 */
export interface UpdatePositionRequest {
  positionX: number;
  positionY: number;
  rotation: number;
  backBarRotation: number;
}

/** 评论统计 */
export interface CommentStats {
  totalCount: number;
}

/** WebSocket 事件类型 */
export type WSEventType =
  | 'comment:new'
  | 'comment:update'
  | 'comment:delete'
  | 'comment:like'
  | 'notification:new'
  | 'user:online';

/** WebSocket 消息 */
export interface WSMessage {
  type: WSEventType;
  payload: unknown;
}
