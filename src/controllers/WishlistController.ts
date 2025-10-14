import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

export class WishlistController {
  async get(req: Request, res: Response) {
    const userId = req.user?.userId;

    const items = await prisma.wishlistItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      status: 'success',
      data: { items },
    });
  }

  async add(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { productId } = req.body;

    const existing = await prisma.wishlistItem.findUnique({
      where: {
        userId_productId: {
          userId: userId!,
          productId,
        },
      },
    });

    if (existing) {
      return res.json({
        status: 'success',
        message: 'Item already in wishlist',
      });
    }

    const item = await prisma.wishlistItem.create({
      data: {
        userId: userId!,
        productId,
      },
      include: {
        product: true,
      },
    });

    res.status(201).json({
      status: 'success',
      data: { item },
    });
  }

  async remove(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;

    const deleted = await prisma.wishlistItem.deleteMany({
      where: { id, userId },
    });

    if (deleted.count === 0) {
      throw new AppError('Wishlist item not found', 404);
    }

    res.json({
      status: 'success',
      message: 'Item removed from wishlist',
    });
  }
}

