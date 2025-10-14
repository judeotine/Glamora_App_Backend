import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';

const prisma = new PrismaClient();

export class SocialController {
  async getFeed(req: Request, res: Response) {
    const { page = 1, limit = 20 } = req.query;

    const posts = await prisma.post.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        likes: true,
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 3,
        },
      },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: (Number(page) - 1) * Number(limit),
    });

    res.json({
      status: 'success',
      data: { posts },
    });
  }

  async createPost(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { content, imageUrls = [] } = req.body;

    const post = await prisma.post.create({
      data: {
        userId: userId!,
        content,
        imageUrls,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { post },
    });
  }

  async likePost(req: Request, res: Response) {
    const { postId } = req.params;
    const userId = req.user?.userId;

    const existing = await prisma.like.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: userId!,
        },
      },
    });

    if (existing) {
      return res.json({
        status: 'success',
        message: 'Already liked',
      });
    }

    await prisma.like.create({
      data: {
        postId,
        userId: userId!,
      },
    });

    res.status(201).json({
      status: 'success',
      message: 'Post liked',
    });
  }

  async unlikePost(req: Request, res: Response) {
    const { postId } = req.params;
    const userId = req.user?.userId;

    await prisma.like.deleteMany({
      where: {
        postId,
        userId,
      },
    });

    res.json({
      status: 'success',
      message: 'Post unliked',
    });
  }

  async createComment(req: Request, res: Response) {
    const { postId } = req.params;
    const userId = req.user?.userId;
    const { content } = req.body;

    const comment = await prisma.comment.create({
      data: {
        postId,
        userId: userId!,
        content,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { comment },
    });
  }
}

