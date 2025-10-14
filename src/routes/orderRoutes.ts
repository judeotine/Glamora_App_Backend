import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';
import { authenticate } from '../middleware/auth';

const router = Router();
const orderController = new OrderController();

router.use(authenticate);

router.post('/', orderController.create);
router.get('/', orderController.list);
router.get('/:id', orderController.getById);

export default router;

