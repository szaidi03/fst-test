import { Response } from 'express';
import { ResponseService } from '../services/ResponseService';
import { AuthRequest } from '../middlewares/auth.middleware';

const responseService = new ResponseService();

export class ResponseController {

    async submit(req: AuthRequest, res: Response): Promise<void> {
        try {
            const surveyId = parseInt(req.params.id);
            const { answers } = req.body;
            const userId = req.user?.userId; // Can be optional for anonymous surveys

            if (!answers || !Array.isArray(answers)) {
                res.status(400).json({ message: 'Invalid answers format' });
                return;
            }

            const response = await responseService.submitResponse(surveyId, answers, userId);
            res.status(201).json({ message: 'Response submitted successfully', responseId: response.id });
        } catch (error: any) {
            res.status(500).json({ message: 'Error submitting response', error: error.message });
        }
    }

    async getResults(req: AuthRequest, res: Response): Promise<void> {
        try {
            const surveyId = parseInt(req.params.id);
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }

            const results = await responseService.getSurveyResults(surveyId, userId);
            res.status(200).json(results);
        } catch (error: any) {
            res.status(403).json({ message: 'Error fetching results', error: error.message });
        }
    }
}
