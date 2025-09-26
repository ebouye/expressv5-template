import { Response, Request, NextFunction } from "express";
import { HttpError } from "../utils/http-error";
import HttpStatusCodes from "../utils/http-status-codes";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  console.log(err);

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  const statusCode = err.statusCode || HttpStatusCodes.INTERNAL_SERVER_ERROR;

  console.error("🚨 Error", err.stack);
  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
};
