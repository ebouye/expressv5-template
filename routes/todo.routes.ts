import { Router } from "express";
import {
  createNewTodo,
  getAll,
  getTodoById,
  removeTodo,
  updateTodo,
} from "../controllers/todo.controller";
import { validateBody } from "../middleware/validation.middleware";
import {
  CreateTodoSchema,
  UpdateTodoSchema,
} from "../validators/todo.validator";
const todoRoute = Router();

todoRoute.get("/", getAll);
todoRoute.post("/", validateBody(CreateTodoSchema), createNewTodo);
todoRoute.put("/:id", validateBody(UpdateTodoSchema), updateTodo);

todoRoute.get("/:id", getTodoById);
todoRoute.delete("/:id", removeTodo);

export default todoRoute;
