import { z } from "zod";
import {
  extendZodWithOpenApi,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";

extendZodWithOpenApi(z);

const registry = new OpenAPIRegistry();

export const UserIdSchema = registry.registerParameter(
  "UserId",
  z.number().openapi({
    param: {
      name: "id",
      in: "path",
    },
  })
);

export const UserSchema = z
  .object({
    id: z.number().openapi({ example: 1 }),
    email: z.string().email("Invalid email format"),
    name: z
      .string()
      .min(2, "Name required and must be a least 2 charaters")
      .max(50, "Title too long"),
  })
  .openapi("User");

export const UpdateUserSchema = UserSchema.partial().openapi("UpdateUserInput");

export type UserData = z.infer<typeof UserSchema>;
export type UpdateUserData = z.infer<typeof UpdateUserSchema>;
