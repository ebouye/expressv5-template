import { Response, Request, NextFunction } from "express";
import { HttpError } from "../utils/http-error";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  console.error("🚨 Error", err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
