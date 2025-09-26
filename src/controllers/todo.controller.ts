import { Request, Response } from "express";
import { CreateTodoData, UpdateTodoData } from "../types";
import { HttpError } from "../utils/http-error";
import HttpStatusCodes from "../utils/http-status-codes";
import todoService from "../services/todo.service";
import userService from "../services/user.service";

// Functions

async function getAll(req: Request, res: Response) {
  const user = await userService.findUserById(req.user?.id);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }
  const todos = await todoService.getAll(user.id);
  res.status(200).json({
    success: true,
    data: todos,
  });
}

async function createNewTodo(req: Request, res: Response) {
  const user = await userService.findUserById(req.user?.id);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }

  const data = req.body as CreateTodoData;

  const todo = await todoService.create({ ...data, ownerId: user.id });

  res.status(HttpStatusCodes.CREATED).json({
    success: true,
    data: todo,
  });
}

async function getTodoById(req: Request, res: Response) {
  const todoId = Number(req.params.id);
  const user = await userService.findUserById(req.user?.id);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }

  if (!Number.isInteger(todoId)) {
    throw new HttpError(HttpStatusCodes.BAD_REQUEST, "Invalid ID parameter");
  }

  const todo = await todoService.findById(todoId, user.id);

  if (!todo) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "Todo not found with this ID."
    );
  }

  res.status(HttpStatusCodes.OK).json({
    success: true,
    data: todo,
  });
}

async function updateTodo(req: Request, res: Response) {
  const user = await userService.findUserById(req.user?.id);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }
  const todoId = Number(req.params.id);
  const updateTodoData = req.body as UpdateTodoData;

  if (!Number.isInteger(todoId)) {
    throw new HttpError(HttpStatusCodes.BAD_REQUEST, "Invalid ID parameter");
  }

  const updatedTodo = await todoService.update(todoId, user.id, updateTodoData);

  res.status(HttpStatusCodes.OK).json({
    success: true,
    data: updatedTodo,
  });
}

async function removeTodo(req: Request, res: Response) {
  const user = await userService.findUserById(req.user?.id);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }
  const todoId = Number(req.params.id);

  if (!Number.isInteger(todoId)) {
    throw new HttpError(HttpStatusCodes.BAD_REQUEST, "Invalid ID parameter");
  }

  await todoService.delete(todoId, user.id);
  res.status(HttpStatusCodes.NO_CONTENT).end();
}

// Export defaults

export { createNewTodo, updateTodo, getAll, getTodoById, removeTodo };
