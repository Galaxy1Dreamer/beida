import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAllUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      username: true,
      avatarType: true,
      avatarText: true,
      avatarBgColor: true,
    },
  });
}
