import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

export const CreateTodoSchema = z
  .object({
    title: z
      .string()
      .min(2, "Title required and must be a least 2 charaters")
      .max(200, "Title too long"),
    description: z.string().max(1000, "Description too long").optional(),
  })
  .openapi("CreateTodoInput");

export const UpdateTodoSchema =
  CreateTodoSchema.partial().openapi("UpdateTodoInput");

export type CreateTodoData = z.infer<typeof CreateTodoSchema>;
export type UpdateTodoData = z.infer<typeof UpdateTodoSchema>;
export const TodoSchema = CreateTodoSchema.extend({
  id: z.number().openapi({ example: 1 }),
  ownerId: z.number().openapi({ example: 34 }),
}).openapi("Todo");
