import jwt from "jsonwebtoken";
import { HttpError } from "./http-error";
import userService from "../services/user.service";

export const createAccessToken = async (
  sub: number,
  email: string
): Promise<string> => {
  return jwt.sign({ sub, email }, process.env.AUTH_ACCESS_TOKEN_SECRET!, {
    expiresIn: "15m",
  });
};

export const createRefreshToken = async (userId: number) => {
  const user = await userService.findUserById(userId);
  if (!user) {
    throw new HttpError(404, "User not found.");
  }

  const userSecret = process.env.AUTH_REFRESH_TOKEN_SECRET!;

  return jwt.sign({ sub: user.id, email: user.email }, userSecret, {
    expiresIn: "7d",
  });
};
