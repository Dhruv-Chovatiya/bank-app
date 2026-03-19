import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Create a transfer
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId;
    const { fromAccountId, toAccountId, amount, description } = req.body;

    if (!fromAccountId || !toAccountId || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid fromAccountId, toAccountId, and positive amount required' });
    }

    // Verify both accounts belong to the user? (Optional: you might want to check that fromAccount belongs to user, and toAccount exists)
    // For simplicity, we assume accounts exist and user owns fromAccount.
    // In a real app, you would query account-service or have a shared DB.

    const transaction = await prisma.transaction.create({
      data: {
        fromAccountId,
        toAccountId,
        amount,
        description,
        status: 'completed',
      },
    });

    // Note: This does not actually update balances – you'd need a separate mechanism or use a transaction in a real banking system.
    res.status(201).json(transaction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get transactions for a specific account
router.get('/account/:accountId', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const accountId = req.params.accountId as string;
    const transactions = await prisma.transaction.findMany({
      where: {
        OR: [
          { fromAccountId: accountId },
          { toAccountId: accountId },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
