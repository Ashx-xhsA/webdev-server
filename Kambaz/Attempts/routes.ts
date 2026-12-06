import attemptDao from './dao';
import quizDao from '../Quizzes/dao';
export default function AttemptRoutes(app: any, db: any) {
  const dao = attemptDao();
  const quizzes = quizDao();

  app.post('/api/quizzes/:quizId/attempts', async (req: any, res: any) => {
    const currentUser = req.session['currentUser'];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quizId = req.params.quizId;
    const quiz = await quizzes.findQuizById(quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const used = await dao.countAttempts(quizId, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (used >= allowed) {
      res.status(403).json({ message: 'No attempts left' });
      return;
    }
    const attempt = {
      quiz: quizId,
      user: currentUser._id,
      answers: req.body.answers,
      score: req.body.score,
      attemptNumber: used + 1,
    };
    const createdAttempt = await dao.createAttempt(attempt);
    res.json(createdAttempt);
  });

  app.get(
    '/api/quizzes/:quizId/attempts/latest',
    async (req: any, res: any) => {
      const currentUser = req.session['currentUser'];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      const quizId = req.params.quizId;
      const attempt = await dao.findLatestAttempt(quizId, currentUser._id);
      const count = await dao.countAttempts(quizId, currentUser._id);
      res.json({ attempt: attempt, count: count });
    },
  );
}
