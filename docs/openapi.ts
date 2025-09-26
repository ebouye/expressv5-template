import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";
import { TodoSchema } from "../src/validators/todo.validator";
import { UserIdSchema, UserSchema } from "../src/validators/user.validator";
import { z } from "zod";
import { writeFileSync } from "node:fs";
import path, { dirname } from "node:path";
import yaml from "yaml";
import { fileURLToPath } from "node:url";
import { registerSchema } from "../src/validators/auth.validator";

const registry = new OpenAPIRegistry();
const __filename = fileURLToPath(import.meta.url);

const bearerAuth = registry.registerComponent("securitySchemes", "bearerAuth", {
  type: "http",
  scheme: "bearer",
  bearerFormat: "JWT",
});

registry.registerPath({
  tags: ["Todos"],
  method: "post",
  path: "/api/todos",
  description: "Create new todo by a user",
  summary: "Create a todo",
  security: [{ [bearerAuth.name]: [] }],
  request: {
    params: z.object({ id: UserIdSchema }),
  },
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "array",
          items: { $ref: "#/components/schemas/Todo" }, // ✅
        },
      },
    },
  },
  responses: {
    201: {
      description: "Created",
      content: {
        "application/json": {
          schema: TodoSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Todos"],
  method: "get",
  path: "/api/todos/:id",
  description: "Get a todo by id from a user",
  summary: "Get a todo",
  security: [{ [bearerAuth.name]: [] }],
  request: {
    params: z.object({ id: UserIdSchema }),
  },
  responses: {
    200: {
      description: "OK",
      content: {
        "application/json": {
          schema: TodoSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Todos"],
  method: "put",
  path: "/api/todos/:id",
  description: "Update a todo by id from a user",
  summary: "Update a todo",
  security: [{ [bearerAuth.name]: [] }],
  request: {
    params: z.object({ id: UserIdSchema }),
  },
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "array",
          items: { $ref: "#/components/schemas/Todo" }, // ✅
        },
      },
    },
  },
  responses: {
    200: {
      description: "OK",
      content: {
        "application/json": {
          schema: TodoSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Todos"],
  method: "delete",
  path: "/api/todos/:id",
  description: "Delete a todo by id from a user",
  summary: "Delete a todo",
  security: [{ [bearerAuth.name]: [] }],
  request: {
    params: z.object({ id: UserIdSchema }),
  },
  responses: {
    204: {
      description: "No Content",
      content: {
        "application/json": {
          schema: TodoSchema,
        },
      },
    },
  },
});

// Auth

registry.registerPath({
  tags: ["Auth"],
  method: "post",
  path: "/api/auth/register",
  description: "User register",
  summary: "Register",
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "object",
          items: { $ref: "#/components/schemas/RegisterInput" }, // ✅
        },
      },
    },
  },
  responses: {
    201: {
      description: "Created",
      content: {
        "application/json": {
          schema: registerSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Auth"],
  method: "post",
  path: "/api/auth/login",
  description: "User login",
  summary: "Login",
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "object",
          items: { $ref: "#/components/schemas/LoginInput" }, // ✅
        },
      },
    },
  },
  responses: {
    201: {
      description: "Created",
      content: {
        "application/json": {
          schema: registerSchema,
        },
      },
    },
  },
});

// User profile
registry.registerPath({
  tags: ["Users"],
  method: "get",
  path: "/api/users/profile",
  description: "Get user profile a user",
  summary: "User profile",
  security: [{ [bearerAuth.name]: [] }],
  responses: {
    200: {
      description: "OK",
      content: {
        "application/json": {
          schema: UserSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Users"],
  method: "put",
  path: "/api/users/profile",
  description: "Update user profile a user",
  summary: "Update user profile",
  security: [{ [bearerAuth.name]: [] }],
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "object",
          items: { $ref: "#/components/schemas/UpdateUserInput" }, // ✅
        },
      },
    },
  },
  responses: {
    200: {
      description: "OK",
      content: {
        "application/json": {
          schema: UserSchema,
        },
      },
    },
  },
});

registry.registerPath({
  tags: ["Users"],
  method: "post",
  path: "/api/users/uploads/photos",
  description: "Upload user profile photo",
  summary: "Upload user profile photo",
  security: [{ [bearerAuth.name]: [] }],
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "object",
          // items: { $ref: "#/components/schemas/UpdateUserInput" }, // ✅
        },
      },
    },
  },
  responses: {
    200: {
      description: "OK",
    },
  },
});

registry.registerPath({
  tags: ["Users"],
  method: "post",
  path: "/api/users/logout",
  description: "Logout user",
  summary: "Logout",
  security: [{ [bearerAuth.name]: [] }],
  responses: {
    204: {
      description: "No Content",
      content: {
        "application/json": {
          schema: UserSchema,
        },
      },
    },
  },
});

function getOpenApiDocumentation() {
  const generator = new OpenApiGeneratorV3(registry.definitions);

  return generator.generateDocument({
    openapi: "3.0.0",
    info: {
      title: "TODO List API",
      version: "1.0.0",
      description: "API documentation for your Node.js Express Todo App",
    },
  });
}
export function writeDocumentation() {
  const docs = getOpenApiDocumentation();

  const fileContent = yaml.stringify(docs);

  const outputPath = path.join(dirname(__filename), "openapi-docs.yaml");
  writeFileSync(outputPath, fileContent, {
    encoding: "utf-8",
  });
}

writeDocumentation();
