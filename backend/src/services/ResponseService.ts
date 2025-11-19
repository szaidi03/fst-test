import { AppDataSource } from '../data-source';
import { Survey } from '../entities/Survey';
import { User } from '../entities/User';
import { Response } from '../entities/Response';
import { Answer } from '../entities/Answer';
import { Question } from '../entities/Question';

const responseRepository = AppDataSource.getRepository(Response);
const surveyRepository = AppDataSource.getRepository(Survey);
const userRepository = AppDataSource.getRepository(User);
const questionRepository = AppDataSource.getRepository(Question);

interface AnswerInput {
    questionId: number;
    value: string | string[];
}

export class ResponseService {

    async submitResponse(surveyId: number, answersData: AnswerInput[], userId?: number): Promise<Response> {
        const survey = await surveyRepository.findOneBy({ id: surveyId });
        if (!survey) {
            throw new Error('Survey not found');
        }

        let user: User | undefined;
        if (userId) {
            user = await userRepository.findOneBy({ id: userId });
            if (!user) {
                throw new Error('User not found');
            }
        }

        const response = responseRepository.create({
            survey: survey,
            user: user, // Can be undefined for anonymous responses
        });

        const savedResponse = await responseRepository.save(response);

        const answers: Answer[] = [];
        for (const answerData of answersData) {
            const question = await questionRepository.findOneBy({ id: answerData.questionId });
            if (!question) {
                throw new Error(`Question with id ${answerData.questionId} not found`);
            }
            const answer = new Answer();
            answer.question = question;
            answer.value = answerData.value;
            answer.response = savedResponse;
            answers.push(answer);
        }

        await AppDataSource.getRepository(Answer).save(answers);

        savedResponse.answers = answers;
        return savedResponse;
    }

    async getSurveyResults(surveyId: number, ownerId: number): Promise<any> {
        // First, verify the user owns the survey to view results
        const survey = await surveyRepository.findOne({
            where: { id: surveyId, user: { id: ownerId } },
            relations: ['questions']
        });

        if (!survey) {
            throw new Error('Survey not found or user is not the owner.');
        }

        const responses = await responseRepository.find({
            where: { survey: { id: surveyId } },
            relations: ['answers', 'answers.question']
        });

        const results: any = {
            surveyId: survey.id,
            surveyTitle: survey.title,
            totalResponses: responses.length,
            questions: []
        };

        for (const question of survey.questions) {
            const questionResult: any = {
                questionId: question.id,
                questionText: question.text,
                questionType: question.type,
                answers: []
            };

            const relevantAnswers = responses
                .flatMap(r => r.answers)
                .filter(a => a.question.id === question.id);

            if (question.type === 'text') {
                questionResult.answers = relevantAnswers.map(a => a.value);
            } else { // radio, checkbox, dropdown
                const answerCounts: { [key: string]: number } = {};
                for (const option of question.options || []) {
                    answerCounts[option] = 0;
                }

                for (const answer of relevantAnswers) {
                    if (Array.isArray(answer.value)) { // Checkbox
                        for (const val of answer.value) {
                            if (answerCounts.hasOwnProperty(val)) {
                                answerCounts[val]++;
                            }
                        }
                    } else { // Radio, dropdown
                        if (answerCounts.hasOwnProperty(answer.value as string)) {
                            answerCounts[answer.value as string]++;
                        }
                    }
                }
                questionResult.answers = answerCounts;
            }
            results.questions.push(questionResult);
        }

        return results;
    }
}
