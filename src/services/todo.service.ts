import { Prisma } from "../generated/prisma";
import {
  CreateTodoData,
  TodoRequest,
  UpdateTodoData,
} from "../types/todo.types";
import { HttpError } from "../utils/http-error";
import { prisma } from "../utils/prisma-client";

// Function

/**
 * Create a todo
 */
const create = async (data: CreateTodoData): Promise<TodoRequest> => {
  return prisma.todo.create({
    data,
    select: {
      id: true,
      title: true,
      description: true,
      completed: true,
      createdAt: true,
    },
  });
};

/**
 * Get all todos
 */
const getAll = async (
  ownerId: Prisma.TodoWhereUniqueInput["ownerId"]
): Promise<TodoRequest[]> => {
  return await prisma.todo.findMany({
    where: {
      ownerId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      completed: true,
      createdAt: true,
    },
  });
};

/**
 * Get one todo
 */
const findById = async (
  id: Prisma.TodoWhereUniqueInput["id"],
  ownerId: Prisma.TodoWhereUniqueInput["ownerId"]
): Promise<TodoRequest | null> => {
  return await prisma.todo.findUnique({
    where: {
      id,
      ownerId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      completed: true,
      createdAt: true,
    },
  });
};

/**
 * Update a todo
 */
const update = async (
  id: Prisma.TodoWhereUniqueInput["id"],
  ownerId: Prisma.TodoWhereUniqueInput["ownerId"],
  data: UpdateTodoData
): Promise<TodoRequest> => {
  return await prisma.todo.update({
    where: { id, ownerId },
    data,
    select: {
      id: true,
      title: true,
      description: true,
      completed: true,
      updatedAt: true,
    },
  });
};

/**
 * Delete a todo
 */
const _delete = async (
  id: Prisma.TodoWhereUniqueInput["id"],
  ownerId: Prisma.TodoWhereUniqueInput["ownerId"]
): Promise<void> => {
  try {
    await prisma.todo.delete({
      where: { id, ownerId },
    });
  } catch (error: any) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new HttpError(404, "Todo not found or not owned");
    }
    throw error;
  }
};

export default {
  create,
  update,
  getAll,
  findById,
  delete: _delete,
};
