import { Router } from 'express';
import { CartController } from '../controllers/CartController';
import { authenticate } from '../middleware/auth';

const router = Router();
const cartController = new CartController();

router.use(authenticate);

router.get('/', cartController.get);
router.post('/add', cartController.add);
router.put('/:itemId', cartController.update);
router.delete('/:itemId', cartController.remove);

export default router;

