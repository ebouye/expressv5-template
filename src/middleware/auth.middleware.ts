import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types";
import { HttpError } from "../utils/http-error";
import userService from "../services/user.service";
import HttpStatusCodes from "../utils/http-status-codes";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ success: false, message: "No token provided" });
    return;
  }

  const token = authHeader.replace("Bearer ", "");
  let payload: JwtPayload;

  try {
    payload = jwt.verify(
      token,
      process.env.AUTH_ACCESS_TOKEN_SECRET!
    ) as JwtPayload;
  } catch {
    res.status(403).json({ success: false, message: "Invalid token" });
    return;
  }

  // Check if refresh token because if not user are not connected token should not work anymore.
  const cookie = req.headers.cookie;
  const refreshToken = cookie?.replace("refreshToken=", "");

  if (!refreshToken) {
    throw new HttpError(HttpStatusCodes.UNAUTHORIZED, "Invalid token");
  }

  const user = await userService.findUserById(payload.sub);

  if (!user) {
    res.sendStatus(404).json({ success: false, message: "User not found" });
    return;
  }

  if (!payload.sub) {
    throw new HttpError(400, "Cannot find sub in jwt payload response");
  }

  req.user = { id: payload.sub };
  next();
};
