import mongoose from 'mongoose';
const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: 'QuizModel', required: true },
    user: { type: String, ref: 'UserModel', required: true },
    answers: { type: Object, default: {} },
    score: { type: Number, default: 0 },
    attemptNumber: { type: Number, default: 1 },
    submittedAt: { type: Date, default: Date.now },
  },
  { collection: 'attempts' },
);
export default attemptSchema;
