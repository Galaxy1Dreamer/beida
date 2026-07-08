import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getCommentById(commentId: string) {
  return prisma.comment.findUnique({ where: { id: commentId } });
}

export async function getAllComments() {
  return prisma.comment.findMany({
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatarType: true,
          avatarText: true,
          avatarBgColor: true,
        },
      },
      _count: { select: { likes: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createComment(userId: string, content: string) {
  const cardColors = ['purple', 'green', 'blue', 'pinkGradient', 'yellowGradient', 'orangeGradient'];
  const backBarColors = ['orange', 'blue', 'yellow', 'violet', 'cyan'];
  const randomCardColor = cardColors[Math.floor(Math.random() * cardColors.length)];
  const randomBarColor = backBarColors[Math.floor(Math.random() * backBarColors.length)];
  const randomRotation = Math.random() > 0.5 ? 10 : -10;
  const randomBarRotation = Math.random() > 0.5 ? -20 : -40;

  return prisma.comment.create({
    data: {
      content,
      userId,
      cardColor: randomCardColor,
      backBarColor: randomBarColor,
      rotation: randomRotation,
      backBarRotation: randomBarRotation,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatarType: true,
          avatarText: true,
          avatarBgColor: true,
        },
      },
      _count: { select: { likes: true } },
    },
  });
}

export async function updateCommentPosition(
  commentId: string,
  data: {
    positionX: number;
    positionY: number;
    rotation: number;
    backBarRotation: number;
  }
) {
  return prisma.comment.update({
    where: { id: commentId },
    data,
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatarType: true,
          avatarText: true,
          avatarBgColor: true,
        },
      },
      _count: { select: { likes: true } },
    },
  });
}

export async function deleteComment(commentId: string) {
  return prisma.comment.delete({ where: { id: commentId } });
}

export async function toggleLike(userId: string, commentId: string) {
  const existing = await prisma.like.findUnique({
    where: { userId_commentId: { userId, commentId } },
  });

  if (existing) {
    await prisma.like.delete({
      where: { userId_commentId: { userId, commentId } },
    });
    return false; // unliked
  } else {
    await prisma.like.create({ data: { userId, commentId } });
    return true; // liked
  }
}

export async function getCommentStats() {
  const totalCount = await prisma.comment.count();
  return { totalCount };
}
