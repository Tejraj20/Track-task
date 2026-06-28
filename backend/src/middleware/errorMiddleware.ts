import { Request, Response, NextFunction } from "express";

export interface CustomError extends Error {
  statusCode?: number;
  code?: number;
  errors?: any;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("💥 Error Logged in Middleware:", err);

  const statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose Bad ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Resource not found. Invalid ID format.",
    });
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError" && err.errors) {
    const validationMessages = Object.values(err.errors).map(
      (val: any) => val.message
    );
    return res.status(400).json({
      message: "Validation Error",
      errors: validationMessages,
    });
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    return res.status(400).json({
      message: "Duplicate field value entered.",
    });
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};
