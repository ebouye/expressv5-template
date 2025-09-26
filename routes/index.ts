import { RequestHandler, Router } from "express";
import authRouter from "./auth.routes";
import userRouter from "./user.routes";
import { authenticate } from "../middleware/auth.middleware";
import todoRoute from "./todo.routes";

const router = Router();

router.use("/auth", authRouter);
router.use(authenticate);
router.use("/users", userRouter);
router.use("/todos", todoRoute);

export default router;
