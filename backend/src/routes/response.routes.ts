import { Router } from 'express';
import { ResponseController } from '../controllers/ResponseController';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();
const responseController = new ResponseController();

// Anyone can submit a response to a survey
router.post('/surveys/:id/respond', responseController.submit);

// Only the survey owner can view results, requires authentication
router.get('/surveys/:id/results', authenticateToken, responseController.getResults);

export default router;
