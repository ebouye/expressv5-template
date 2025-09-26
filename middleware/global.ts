import express, {
  Request,
  ErrorRequestHandler,
  Express,
  RequestHandler,
} from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./error.middleware";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import { writeDocumentation } from "../docs/openapi";
import path, { dirname } from "node:path";
import { readFileSync } from "node:fs";
import yaml from "yaml";
export const applyMiddlewares = (app: Express) => {
  // Security
  app.use(helmet());

  // Parsing
  app.use(express.json({ limit: "10mb" }) as RequestHandler);
  app.use(
    express.urlencoded({ extended: true, limit: "10mb" }) as RequestHandler
  );

  // Cors
  app.use(cors());

  // Docs

  writeDocumentation(); // Generate OpenAPI document

  const rootPath = process.cwd();
  const filePath = path.join(rootPath, "docs", "openapi-docs.yaml");
  const fileContent = readFileSync(filePath, "utf-8");
  const swaggerDocument = yaml.parse(fileContent);

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  // Logging (only in dev)
  if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  // Rate limiter
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

  // Error Handler
  app.use(errorHandler as ErrorRequestHandler);
};
