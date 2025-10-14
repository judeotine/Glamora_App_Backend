import rateLimit from 'express-rate-limit';

export const createRateLimiter = (
  windowMs: number = 15 * 60 * 1000,
  max: number = 100
) => {
  return rateLimit({
    windowMs,
    max,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  });
};

export const authLimiter = createRateLimiter(15 * 60 * 1000, 5);

export const apiLimiter = createRateLimiter(15 * 60 * 1000, 100);

export const designLimiter = createRateLimiter(60 * 60 * 1000, 10);

