import { Request, Response } from 'express';
import { paymentService } from '../services/PaymentService';
import { AppError } from '../middleware/errorHandler';

export class PaymentController {
  async createPaymentIntent(req: Request, res: Response) {
    const { amount, currency } = req.body;

    if (!amount || amount <= 0) {
      throw new AppError('Invalid amount', 400);
    }

    const result = await paymentService.createPaymentIntent(amount, currency);

    res.json({
      status: 'success',
      data: result,
    });
  }

  async confirmPayment(req: Request, res: Response) {
    const { paymentIntentId } = req.body;

    if (!paymentIntentId) {
      throw new AppError('Payment intent ID required', 400);
    }

    const success = await paymentService.confirmPayment(paymentIntentId);

    if (!success) {
      throw new AppError('Payment confirmation failed', 400);
    }

    res.json({
      status: 'success',
      message: 'Payment confirmed',
    });
  }
}

