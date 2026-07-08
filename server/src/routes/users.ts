import { Router, Response } from 'express';
import { getAllUsers } from '../services/userService';

const router = Router();

// GET /api/users
router.get('/', async (_req, res: Response) => {
  const users = await getAllUsers();
  res.json(users);
});

export default router;
