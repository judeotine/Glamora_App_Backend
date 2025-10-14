import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';
import { notificationService } from '../services/NotificationService';

const prisma = new PrismaClient();

export class OrderController {
  async create(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { items, shippingAddress } = req.body;

    const totalAmount = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    const order = await prisma.order.create({
      data: {
        userId: userId!,
        totalAmount,
        shippingAddress,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    await prisma.cartItem.deleteMany({ where: { userId } });

    await notificationService.notifyOrderUpdate(userId!, order.id, 'created');

    res.status(201).json({
      status: 'success',
      data: { order },
    });
  }

  async list(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { page = 1, limit = 20 } = req.query;

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: (Number(page) - 1) * Number(limit),
    });

    const total = await prisma.order.count({ where: { userId } });

    res.json({
      status: 'success',
      data: {
        orders,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;

    const order = await prisma.order.findFirst({
      where: { id, userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    res.json({
      status: 'success',
      data: { order },
    });
  }
}

