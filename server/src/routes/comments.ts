import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { createCommentSchema, updatePositionSchema } from '../utils/validate';
import {
  getAllComments,
  createComment,
  getCommentById,
  updateCommentPosition,
  deleteComment,
  toggleLike,
  getCommentStats,
} from '../services/commentService';
import { broadcast } from '../websocket/wsServer';

const router = Router();

// GET /api/comments — 获取所有评论
router.get('/', async (_req, res: Response) => {
  const comments = await getAllComments();
  res.json(comments);
});

// GET /api/comments/stats — 评论统计
router.get('/stats', async (_req, res: Response) => {
  const stats = await getCommentStats();
  res.json(stats);
});

// POST /api/comments — 创建评论
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const data = createCommentSchema.parse(req.body);
    const comment = await createComment(req.userId!, data.content);
    broadcast({ type: 'comment:new', payload: comment });
    res.json(comment);
  } catch (err: any) {
    const message = err?.issues
      ? err.issues.map((i: any) => i.message).join('; ')
      : err.message;
    res.status(400).json({ message });
  }
});

// PUT /api/comments/:id/position — 更新卡片位置(仅作者本人)
router.put('/:id/position', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    // 所有权校验: 只能移动自己的卡片
    const existing = await getCommentById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: '评论不存在' });
      return;
    }
    if (existing.userId !== req.userId) {
      res.status(403).json({ message: '只能移动自己的卡片' });
      return;
    }
    const data = updatePositionSchema.parse(req.body);
    const comment = await updateCommentPosition(req.params.id, data);
    broadcast({ type: 'comment:update', payload: comment });
    res.json(comment);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/comments/:id — 仅作者本人可删除
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const existing = await getCommentById(req.params.id);
    if (!existing) {
      res.status(404).json({ message: '评论不存在' });
      return;
    }
    if (existing.userId !== req.userId) {
      res.status(403).json({ message: '只能删除自己的卡片' });
      return;
    }
    await deleteComment(req.params.id);
    broadcast({ type: 'comment:delete', payload: { id: req.params.id } });
    res.json({ success: true });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// POST /api/comments/:id/like — 点赞/取消点赞
router.post('/:id/like', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const liked = await toggleLike(req.userId!, req.params.id);

    // 重新获取评论获取最新点赞数
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    const comment = await prisma.comment.findUnique({
      where: { id: req.params.id },
      include: { _count: { select: { likes: true } } },
    });

    broadcast({
      type: 'comment:like',
      payload: { commentId: req.params.id, likeCount: comment?._count.likes ?? 0 },
    });
    res.json({ liked, likeCount: comment?._count.likes ?? 0 });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
