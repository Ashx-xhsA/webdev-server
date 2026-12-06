import { v4 as uuidv4 } from 'uuid';
import model from './model';
export default function QuizDao() {
  const createQuiz = async (quiz: any) => {
    const newQuiz = { ...quiz, _id: uuidv4() };
    const createdQuiz = await model.create(newQuiz);
    return createdQuiz;
  };
  const findQuizzesForCourse = async (courseId: string) => {
    const quizzes = await model.find({ course: courseId });
    return quizzes;
  };
  const findQuizById = async (quizId: string) => {
    const quiz = await model.findById(quizId);
    return quiz;
  };

  const updateQuiz = async (quizId: string, updates: any) => {
    const status = await model.updateOne({ _id: quizId }, { $set: updates });
    return status;
  };
  const deleteQuiz = async (quizId: string) => {
    const status = await model.deleteOne({ _id: quizId });
    return status;
  };
  return {
    createQuiz,
    findQuizzesForCourse,
    findQuizById,
    updateQuiz,
    deleteQuiz,
  };
}
