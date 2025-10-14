import { Router } from 'express';
import { SocialController } from '../controllers/SocialController';
import { authenticate } from '../middleware/auth';

const router = Router();
const socialController = new SocialController();

router.use(authenticate);

router.get('/feed', socialController.getFeed);
router.post('/posts', socialController.createPost);
router.post('/posts/:postId/like', socialController.likePost);
router.delete('/posts/:postId/like', socialController.unlikePost);
router.post('/posts/:postId/comment', socialController.createComment);

export default router;

