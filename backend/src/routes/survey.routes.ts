import { Router } from 'express';
import { SurveyController } from '../controllers/SurveyController';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();
const surveyController = new SurveyController();

router.post('/', authenticateToken, surveyController.create);
router.get('/', authenticateToken, surveyController.getAll);
router.get('/:id', authenticateToken, surveyController.getOne);
router.put('/:id', authenticateToken, surveyController.update);
router.delete('/:id', authenticateToken, surveyController.delete);

export default router;
