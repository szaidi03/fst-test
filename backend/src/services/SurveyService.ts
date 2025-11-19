import { AppDataSource } from '../data-source';
import { Survey } from '../entities/Survey';
import { User } from '../entities/User';
import { Question } from '../entities/Question';

const surveyRepository = AppDataSource.getRepository(Survey);
const userRepository = AppDataSource.getRepository(User);

export class SurveyService {

    async createSurvey(surveyData: Partial<Survey>, userId: number): Promise<Survey> {
        const user = await userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new Error('User not found');
        }

        const survey = surveyRepository.create({
            ...surveyData,
            user: user,
            questions: surveyData.questions || []
        });

        return surveyRepository.save(survey);
    }

    async getSurveysByUser(userId: number): Promise<Survey[]> {
        return surveyRepository.find({
            where: { user: { id: userId } },
            relations: ['questions'],
            order: { id: 'DESC' }
        });
    }

    async getSurveyById(surveyId: number, userId: number): Promise<Survey | null> {
        return surveyRepository.findOne({
            where: { id: surveyId, user: { id: userId } },
            relations: ['questions']
        });
    }

    async updateSurvey(surveyId: number, surveyData: Partial<Survey>, userId: number): Promise<Survey | null> {
        const survey = await this.getSurveyById(surveyId, userId);
        if (!survey) {
            return null;
        }

        // Basic merge
        surveyRepository.merge(survey, surveyData);

        // Handle question updates (this can be complex, e.g., adding/removing/updating)
        // For simplicity, this example replaces questions. A more robust implementation would handle updates granularly.
        if (surveyData.questions) {
            const questionRepository = AppDataSource.getRepository(Question);
            // Remove old questions
            await questionRepository.remove(survey.questions);
            // Add new questions
            const newQuestions = surveyData.questions.map(q => questionRepository.create(q));
            survey.questions = newQuestions;
        }

        return surveyRepository.save(survey);
    }

    async deleteSurvey(surveyId: number, userId: number): Promise<boolean> {
        const survey = await this.getSurveyById(surveyId, userId);
        if (!survey) {
            return false;
        }

        await surveyRepository.remove(survey);
        return true;
    }
}
