import { Router } from 'express';
import { WishlistController } from '../controllers/WishlistController';
import { authenticate } from '../middleware/auth';

const router = Router();
const wishlistController = new WishlistController();

router.use(authenticate);

router.get('/', wishlistController.get);
router.post('/add', wishlistController.add);
router.delete('/:id', wishlistController.remove);

export default router;

