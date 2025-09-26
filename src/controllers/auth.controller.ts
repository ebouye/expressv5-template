import { NextFunction, Request, Response } from "express";
import { LoginData, RegisterData } from "../types/auth.types";
import { HttpError } from "../utils/http-error";
import { createAccessToken, createRefreshToken } from "../utils/jwt";
import HttpStatusCodes from "../utils/http-status-codes";
import authService from "../services/auth.service";
import userService from "../services/user.service";
import jwt from "jsonwebtoken";

// Variables

const MAX_AGE_REFRESH_TOKEN = 7 * 24 * 3600 * 1000;

// Functions

async function login(req: Request, res: Response, next: NextFunction) {
  const loginData = req.body as LoginData;

  try {
    const { refreshToken, accessToken } = await authService.login(loginData);
    res
      .status(HttpStatusCodes.OK)
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 3600 * 1000,
      })
      .json({
        success: true,
        data: { accessToken },
      });
  } catch (error) {
    next(error);
  }

}

async function register(req: Request, res: Response) {
  const registerData = req.body as RegisterData;
  const { refreshToken, ...data } = await authService.registerUser(
    registerData
  );

  res
    .status(HttpStatusCodes.CREATED)
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: MAX_AGE_REFRESH_TOKEN,
    })
    .json({
      success: true,
      data,
    });
}

async function refresh(req: Request, res: Response) {
  const cookie = req.headers.cookie;
  const token = cookie?.replace("refreshToken=", "");

  if (!token) {
    throw new HttpError(HttpStatusCodes.UNAUTHORIZED, "No refresh token");
  }

  let payload: any;

  try {
    payload = jwt.verify(token, process.env.AUTH_REFRESH_TOKEN_SECRET!);
  } catch (error) {
    console.log(error);
    throw new HttpError(HttpStatusCodes.FORBIDDEN, "Invalid refresh token");
  }

  const user = await userService.findUserById(payload.sub);

  if (!user) {
    throw new HttpError(HttpStatusCodes.NOT_FOUND, "User not found.");
  }

  const newRefreshToken = await createRefreshToken(user.id);
  const newAccessToken = await createAccessToken(user.id, user.email);

  res
    .status(HttpStatusCodes.OK)
    .cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: MAX_AGE_REFRESH_TOKEN,
    })
    .json({
      success: true,
      accessToken: newAccessToken,
    });
}

export { login, register, refresh };
