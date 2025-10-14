import { Router } from 'express';
import { DesignController } from '../controllers/DesignController';
import { authenticate } from '../middleware/auth';

const router = Router();
const designController = new DesignController();

router.use(authenticate);

router.post('/generate', designController.generate);
router.get('/', designController.list);
router.get('/:id', designController.getById);
router.put('/:id', designController.update);
router.delete('/:id', designController.delete);
router.post('/:id/remix', designController.remix);

export default router;

