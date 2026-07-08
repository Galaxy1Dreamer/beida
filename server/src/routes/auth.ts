import { Router, Response } from 'express';
import { loginSchema, registerSchema } from '../utils/validate';
import { registerUser, loginUser, getUserById } from '../services/authService';
import { generateToken, authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);
    const user = await registerUser(data.account, data.password);
    const token = generateToken(user.id);
    res.json({ token, user: { id: user.id, account: user.account } });
  } catch (err: any) {
    const message = err?.issues
      ? err.issues.map((i: any) => i.message).join('; ')
      : err.message;
    res.status(400).json({ message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await loginUser(data.account, data.password);
    const token = generateToken(user.id);

    const { passwordHash, ...safeUser } = user;
    res.json({
      token,
      user: {
        id: safeUser.id,
        account: safeUser.account,
        username: safeUser.username,
        avatarType: safeUser.avatarType,
        avatarText: safeUser.avatarText,
        avatarBgColor: safeUser.avatarBgColor,
        createdAt: safeUser.createdAt,
        updatedAt: safeUser.updatedAt,
      },
    });
  } catch (err: any) {
    const message = err?.issues
      ? err.issues.map((i: any) => i.message).join('; ')
      : err.message;
    res.status(400).json({ message });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getUserById(req.userId!);
    const { passwordHash, ...safeUser } = user;
    res.json({
      token: '',
      user: safeUser,
    });
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
});

export default router;
