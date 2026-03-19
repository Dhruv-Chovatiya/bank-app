import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Get all accounts for the logged-in user
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: 'User ID not found' });
    }
    const accounts = await prisma.account.findMany({ where: { userId } });
    res.json(accounts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a specific account by ID (must belong to the user)
router.get('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId;
    const accountId = req.params.id as string; // ✅ type assertion
    const account = await prisma.account.findFirst({
      where: { id: accountId, userId },
    });
    if (!account) return res.status(404).json({ error: 'Account not found' });
    res.json(account);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new account
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId;
    const { type, initialBalance = 0 } = req.body;
    if (!type || !['checking', 'savings'].includes(type)) {
      return res.status(400).json({ error: 'Valid account type required (checking or savings)' });
    }
    const account = await prisma.account.create({
      data: { userId: userId!, type, balance: initialBalance },
    });
    res.status(201).json(account);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;