import { RequestHandler, Router } from "express";
import { login, refresh, register } from "../controllers/auth.controller";
import { validateBody } from "../middleware/validation.middleware";
import { registerSchema, loginSchema } from "../validators/auth.validator";

const authRoute = Router();

authRoute.post("/login", validateBody(loginSchema), login);
authRoute.post("/register", validateBody(registerSchema), register);
authRoute.get("/refresh", refresh);

export default authRoute;
