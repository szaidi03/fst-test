import { Response } from 'express';
import { SurveyService } from '../services/SurveyService';
import { AuthRequest } from '../middlewares/auth.middleware'; // Assuming you export this type

const surveyService = new SurveyService();

export class SurveyController {

    async create(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }
            const survey = await surveyService.createSurvey(req.body, userId);
            res.status(201).json(survey);
        } catch (error: any) {
            res.status(500).json({ message: 'Error creating survey', error: error.message });
        }
    }

    async getAll(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }
            const surveys = await surveyService.getSurveysByUser(userId);
            res.status(200).json(surveys);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching surveys', error: error.message });
        }
    }

    async getOne(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            const surveyId = parseInt(req.params.id);
            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }
            const survey = await surveyService.getSurveyById(surveyId, userId);
            if (!survey) {
                res.status(404).json({ message: 'Survey not found' });
                return;
            }
            res.status(200).json(survey);
        } catch (error: any) {
            res.status(500).json({ message: 'Error fetching survey', error: error.message });
        }
    }

    async update(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            const surveyId = parseInt(req.params.id);
            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }
            const survey = await surveyService.updateSurvey(surveyId, req.body, userId);
            if (!survey) {
                res.status(404).json({ message: 'Survey not found' });
                return;
            }
            res.status(200).json(survey);
        } catch (error: any) {
            res.status(500).json({ message: 'Error updating survey', error: error.message });
        }
    }

    async delete(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            const surveyId = parseInt(req.params.id);
            if (!userId) {
                res.status(401).json({ message: 'User not authenticated' });
                return;
            }
            const success = await surveyService.deleteSurvey(surveyId, userId);
            if (!success) {
                res.status(404).json({ message: 'Survey not found' });
                return;
            }
            res.status(204).send(); // No Content
        } catch (error: any) {
            res.status(500).json({ message: 'Error deleting survey', error: error.message });
        }
    }
}
