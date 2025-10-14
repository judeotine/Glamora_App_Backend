import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

export class CartController {
  async get(req: Request, res: Response) {
    const userId = req.user?.userId;

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
    });

    const total = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    res.json({
      status: 'success',
      data: { items: cartItems, total },
    });
  }

  async add(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { productId, quantity = 1 } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product || !product.isAvailable) {
      throw new AppError('Product not available', 400);
    }

    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: userId!,
          productId,
        },
      },
    });

    if (existingItem) {
      const updated = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
        include: { product: true },
      });

      return res.json({
        status: 'success',
        data: { item: updated },
      });
    }

    const cartItem = await prisma.cartItem.create({
      data: {
        userId: userId!,
        productId,
        quantity,
      },
      include: { product: true },
    });

    res.status(201).json({
      status: 'success',
      data: { item: cartItem },
    });
  }

  async update(req: Request, res: Response) {
    const { itemId } = req.params;
    const userId = req.user?.userId;
    const { quantity } = req.body;

    const item = await prisma.cartItem.findFirst({
      where: { id: itemId, userId },
    });

    if (!item) {
      throw new AppError('Cart item not found', 404);
    }

    const updated = await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      include: { product: true },
    });

    res.json({
      status: 'success',
      data: { item: updated },
    });
  }

  async remove(req: Request, res: Response) {
    const { itemId } = req.params;
    const userId = req.user?.userId;

    const deleted = await prisma.cartItem.deleteMany({
      where: { id: itemId, userId },
    });

    if (deleted.count === 0) {
      throw new AppError('Cart item not found', 404);
    }

    res.json({
      status: 'success',
      message: 'Item removed from cart',
    });
  }
}

