import mongoose from 'mongoose';

// One question inside a quiz
const questionSchema = new mongoose.Schema({
  _id: String,
  type: {
    type: String,
    enum: ['MULTIPLE_CHOICE', 'TRUE_FALSE', 'FILL_IN_BLANK'],
    default: 'MULTIPLE_CHOICE',
  },
  title: { type: String, default: 'New Question' },
  points: { type: Number, default: 1 },
  question: { type: String, default: '' }, // WYSIWYG HTML
  // multiple choice: exactly one choice has correct = true
  choices: [{ text: String, correct: Boolean }],
  // answer is true / false
  correctAnswer: { type: Boolean, default: true },
  // fill in the blank: any of these counts as correct (case insensitive)
  possibleAnswers: [String],
});

const schema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true, default: 'Unnamed Quiz' },
    description: { type: String, default: '' },
    course: { type: String, ref: 'CourseModel', required: true },
    quizType: {
      type: String,
      enum: ['gradedQuiz', 'practiceQuiz', 'gradedSurvey', 'ungradedSurvey'],
      default: 'gradedQuiz',
    },
    assignmentType: {
      type: String,
      enum: ['Quizzes', 'Exams', 'Assignments', 'Project'],
      default: 'Quizzes',
    },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },
    published: { type: Boolean, default: false },
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: { type: Boolean, default: false },
    accessCode: { type: String, default: '' },
    oneQuestionAtATime: { type: Boolean, default: true },
    webCamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },

    dueDate: { type: String, default: '' },
    availableDate: { type: String, default: '' },
    untilDate: { type: String, default: '' },
    questions: [questionSchema],
  },
  { collection: 'quizzes' },
);

export default schema;
