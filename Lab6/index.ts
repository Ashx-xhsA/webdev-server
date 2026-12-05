import mongoose from "mongoose";
import TodosDao from "./Todos/dao";
import UsersDao from "../Kambaz/Users/dao";

export default function Lab6(app) {
  const todosDao = TodosDao();
  const usersDao = UsersDao();
  todosDao.seedTodos().catch(() => {});

  // A6 checker reads /lab6/...; keep /api/lab6/... too
  for (const BASE of ["/lab6", "/api/lab6"]) {
    // 6.2.1 connection status
    app.get(`${BASE}/status`, (req, res) => {
      const connected = mongoose.connection.readyState === 1;
      res.json({
        mongo: connected,
        database: connected ? mongoose.connection.name : "not connected",
        note: process.env.DATABASE_CONNECTION_STRING
          ? "Connected with DATABASE_CONNECTION_STRING."
          : "DATABASE_CONNECTION_STRING is not set.",
      });
    });

    // 6.2.5 todos CRUD
    app.get(`${BASE}/todos`, async (req, res) => {
      const { completed } = req.query;
      const todos =
        completed === undefined
          ? await todosDao.findAllTodos()
          : await todosDao.findTodosByCompleted(completed === "true");
      res.json(todos);
    });
    app.get(`${BASE}/todos/:todoId`, async (req, res) => {
      res.json(await todosDao.findTodoById(req.params.todoId));
    });
    app.post(`${BASE}/todos`, async (req, res) => {
      const todo = await todosDao.createTodo(req.body);
      res.status(201).json(todo);
    });
    app.put(`${BASE}/todos/:todoId`, async (req, res) => {
      const { todoId } = req.params;
      await todosDao.updateTodo(todoId, req.body);
      res.json(await todosDao.findTodoById(todoId));
    });
    app.delete(`${BASE}/todos/:todoId`, async (req, res) => {
      const status = await todosDao.deleteTodo(req.params.todoId);
      res.json({ deletedCount: status.deletedCount });
    });

    // 6.2.6 users APIs (same Users DAO as Kambaz)
    app.get(`${BASE}/users`, async (req, res) => {
      const { role, name } = req.query;
      if (role) {
        res.json(await usersDao.findUsersByRole(role));
        return;
      }
      if (name) {
        res.json(await usersDao.findUsersByPartialName(name));
        return;
      }
      res.json(await usersDao.findAllUsers());
    });
    app.get(`${BASE}/users/:userId`, async (req, res) => {
      res.json(await usersDao.findUserById(req.params.userId));
    });
    app.post(`${BASE}/users`, async (req, res) => {
      const user = await usersDao.createUser(req.body);
      res.status(201).json(user);
    });
    app.put(`${BASE}/users/:userId`, async (req, res) => {
      const { userId } = req.params;
      await usersDao.updateUser(userId, req.body);
      res.json(await usersDao.findUserById(userId));
    });
    app.delete(`${BASE}/users/:userId`, async (req, res) => {
      const status = await usersDao.deleteUser(req.params.userId);
      res.json({ deletedCount: status.deletedCount });
    });
  }
}
