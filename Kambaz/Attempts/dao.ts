import { v4 as uuidv4 } from 'uuid';
import model from './model';
export default function AttemptDao() {
  const createAttempt = async (attempt: any) => {
    const newAttempt = { ...attempt, _id: uuidv4() };
    const createdAttempt = await model.create(newAttempt);
    return createdAttempt;
  };
  const countAttempts = async (quizId: string, userId: string) => {
    const count = await model.countDocuments({ quiz: quizId, user: userId });
    return count;
  };
  const findLatestAttempt = async (quizId: string, userId: string) => {
    const attempt = await model
      .findOne({ quiz: quizId, user: userId })
      .sort({ attemptNumber: -1 });
    return attempt;
  };
  return {
    createAttempt,
    countAttempts,
    findLatestAttempt,
  };
}
