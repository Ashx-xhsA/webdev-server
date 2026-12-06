import quizDao from './dao';
export default function QuizRoutes(app: any, db: any) {
  const dao = quizDao();
  app.get('/api/courses/:courseId/quizzes', async (req: any, res: any) => {
    const courseId = req.params.courseId;
    const quizzes = await dao.findQuizzesForCourse(courseId);
    res.json(quizzes);
  });
  app.get('/api/quizzes/:quizId', async (req: any, res: any) => {
    const quizId = req.params.quizId;
    const quiz = await dao.findQuizById(quizId);
    res.json(quiz);
  });
  app.post('/api/courses/:courseId/quizzes', async (req: any, res: any) => {
    const quiz = { ...req.body, course: req.params.courseId };
    const createdQuiz = await dao.createQuiz(quiz);
    res.json(createdQuiz);
  });
  app.put('/api/quizzes/:quizId', async (req: any, res: any) => {
    const quizId = req.params.quizId;
    const updates = req.body;
    await dao.updateQuiz(quizId, updates);

    const quiz = await dao.findQuizById(quizId);
    res.json(quiz);
  });
  app.delete('/api/quizzes/:quizId', async (req: any, res: any) => {
    const quizId = req.params.quizId;
    const status = await dao.deleteQuiz(quizId);
    res.json(status);
  });
}
