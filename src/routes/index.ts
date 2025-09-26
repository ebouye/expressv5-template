import { RequestHandler, Router } from "express";
import authRouter from "./auth.routes";
import userRouter from "./user.routes";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.use("/auth", authRouter);
router.use(authenticate);
router.use("/users", userRouter);

export default router;
