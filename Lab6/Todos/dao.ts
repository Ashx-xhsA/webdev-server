import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function TodosDao() {
  const findAllTodos = () => model.find();
  const findTodosByCompleted = (completed) => model.find({ completed });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => model.create({ ...todo, _id: uuidv4() });
  const updateTodo = (todoId, todo) =>
    model.updateOne({ _id: todoId }, { $set: todo });
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
  // put two starter todos in an empty collection so the lab has something to show
  const seedTodos = async () => {
    if ((await model.countDocuments()) > 0) return;
    await model.insertMany([
      {
        _id: "1",
        title: "Learn MongoDB",
        completed: false,
        description: "Install Compass and create the kambaz database",
      },
      {
        _id: "2",
        title: "Write a Mongoose schema",
        completed: true,
        description: "Describe the users collection",
      },
    ]);
  };
  return {
    findAllTodos,
    findTodosByCompleted,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    seedTodos,
  };
}
