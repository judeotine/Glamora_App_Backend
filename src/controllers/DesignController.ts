import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/errorHandler';
import { aiDesignService } from '../services/AIDesignService';

const prisma = new PrismaClient();

export class DesignController {
  async generate(req: Request, res: Response) {
    const { type, style, description } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      throw new AppError('Unauthorized', 401);
    }

    const { imageUrl, prompt } = await aiDesignService.generateDesign(
      type,
      style,
      description
    );

    const design = await prisma.design.create({
      data: {
        userId,
        type,
        style,
        description,
        prompt,
        imageUrl,
        metadata: {
          generatedAt: new Date().toISOString(),
          aiModel: 'dall-e-3',
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { design },
    });
  }

  async list(req: Request, res: Response) {
    const userId = req.user?.userId;
    const { page = 1, limit = 20 } = req.query;

    const designs = await prisma.design.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: Number(limit),
      skip: (Number(page) - 1) * Number(limit),
    });

    const total = await prisma.design.count({ where: { userId } });

    res.json({
      status: 'success',
      data: {
        designs,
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

    const design = await prisma.design.findFirst({
      where: { id, userId },
    });

    if (!design) {
      throw new AppError('Design not found', 404);
    }

    res.json({
      status: 'success',
      data: { design },
    });
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;
    const updates = req.body;

    const design = await prisma.design.updateMany({
      where: { id, userId },
      data: updates,
    });

    if (design.count === 0) {
      throw new AppError('Design not found', 404);
    }

    res.json({
      status: 'success',
      message: 'Design updated successfully',
    });
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;

    const design = await prisma.design.deleteMany({
      where: { id, userId },
    });

    if (design.count === 0) {
      throw new AppError('Design not found', 404);
    }

    res.json({
      status: 'success',
      message: 'Design deleted successfully',
    });
  }

  async remix(req: Request, res: Response) {
    const { id } = req.params;
    const userId = req.user?.userId;
    const { modifications } = req.body;

    const originalDesign = await prisma.design.findFirst({
      where: { id },
    });

    if (!originalDesign) {
      throw new AppError('Design not found', 404);
    }

    const remixedDesign = await prisma.design.create({
      data: {
        userId: userId!,
        type: originalDesign.type,
        style: modifications?.style || originalDesign.style,
        description: modifications?.description || originalDesign.description,
        prompt: `Remix of ${originalDesign.id}`,
        imageUrl: originalDesign.imageUrl,
        metadata: {
          remixedFrom: originalDesign.id,
          modifications,
        },
      },
    });

    res.status(201).json({
      status: 'success',
      data: { design: remixedDesign },
    });
  }
}

