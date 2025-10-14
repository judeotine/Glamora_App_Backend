import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class NotificationController {
  async list(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { page = 1, limit = 50 } = req.query;

    const notifications = await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: (Number(page) - 1) * Number(limit),
    });

    const unreadCount = await prisma.notification.count({
      where: { userId, read: false },
    });

    res.json({
      status: 'success',
      data: { notifications, unreadCount },
    });
  }

  async markAsRead(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;

    await prisma.notification.updateMany({
      where: { id, userId },
      data: { read: true },
    });

    res.json({
      status: 'success',
      message: 'Notification marked as read',
    });
  }

  async markAllAsRead(req: Request, res: Response) {
    const userId = req.user?.userId;

    await prisma.notification.updateMany({
      where: { userId, read: false },
      data: { read: true },
    });

    res.json({
      status: 'success',
      message: 'All notifications marked as read',
    });
  }
}

