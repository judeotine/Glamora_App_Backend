import { PrismaClient, NotificationType } from '@prisma/client';

const prisma = new PrismaClient();

interface NotificationPayload {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  metadata?: any;
}

export class NotificationService {
  async createNotification(payload: NotificationPayload) {
    const notification = await prisma.notification.create({
      data: {
        userId: payload.userId,
        type: payload.type,
        title: payload.title,
        message: payload.message,
        metadata: payload.metadata || {},
        read: false,
      },
    });

    await this.sendPushNotification(payload.userId, notification);

    return notification;
  }

  async sendPushNotification(userId: string, notification: any) {
    console.log(`Sending push notification to user ${userId}:`, notification.title);
  }

  async notifyOrderUpdate(userId: string, orderId: string, status: string) {
    return this.createNotification({
      userId,
      type: 'TRANSACTIONAL',
      title: 'Order Update',
      message: `Your order has been ${status}`,
      metadata: { orderId, status },
    });
  }

  async notifyDesignApproved(userId: string, designId: string) {
    return this.createNotification({
      userId,
      type: 'TRANSACTIONAL',
      title: 'Design Approved',
      message: 'Your custom design has been approved and is ready for production',
      metadata: { designId },
    });
  }

  async notifyNewCollection(userId: string, collectionName: string) {
    return this.createNotification({
      userId,
      type: 'SYSTEM',
      title: 'New Collection',
      message: `Check out our new ${collectionName} collection`,
      metadata: { collectionName },
    });
  }

  async notifySpecialOffer(userId: string, offerDetails: string) {
    return this.createNotification({
      userId,
      type: 'SYSTEM',
      title: 'Exclusive Offer',
      message: offerDetails,
      metadata: {},
    });
  }

  async notifyNewFollower(userId: string, followerName: string) {
    return this.createNotification({
      userId,
      type: 'SOCIAL',
      title: 'New Follower',
      message: `${followerName} started following you`,
      metadata: {},
    });
  }

  async notifyLike(userId: string, likerName: string, postId: string) {
    return this.createNotification({
      userId,
      type: 'SOCIAL',
      title: 'New Like',
      message: `${likerName} liked your post`,
      metadata: { postId },
    });
  }

  async notifyComment(userId: string, commenterName: string, postId: string) {
    return this.createNotification({
      userId,
      type: 'SOCIAL',
      title: 'New Comment',
      message: `${commenterName} commented on your post`,
      metadata: { postId },
    });
  }

  async notifyCartReminder(userId: string, itemCount: number) {
    return this.createNotification({
      userId,
      type: 'REMINDER',
      title: 'Cart Reminder',
      message: `You have ${itemCount} item${itemCount > 1 ? 's' : ''} in your cart`,
      metadata: {},
    });
  }

  async notifyPriceDrophlist(userId: string, productName: string, newPrice: number) {
    return this.createNotification({
      userId,
      type: 'REMINDER',
      title: 'Price Drop Alert',
      message: `${productName} is now $${newPrice}`,
      metadata: { productName, newPrice },
    });
  }
}

export const notificationService = new NotificationService();

