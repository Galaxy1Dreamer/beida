import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export async function registerUser(
  account: string,
  password: string
) {
  const existing = await prisma.user.findUnique({ where: { account } });
  if (existing) {
    throw new Error('该账号已注册');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const avatarColors = ['#FFD45E', '#C3ABFF', '#69B1FF'];
  const randomColor =
    avatarColors[Math.floor(Math.random() * avatarColors.length)];
  const username = account.split('@')[0];
  const avatarText = username.charAt(0).toUpperCase();

  const user = await prisma.user.create({
    data: {
      account,
      passwordHash,
      username,
      avatarType: 'text',
      avatarText,
      avatarBgColor: randomColor,
    },
  });

  return { id: user.id, account: user.account };
}

export async function loginUser(account: string, password: string) {
  const user = await prisma.user.findUnique({ where: { account } });
  if (!user) {
    throw new Error('账号或密码错误');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new Error('账号或密码错误');
  }

  return user;
}

export async function getUserById(id: string) {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new Error('用户不存在');
  }
  return user;
}
