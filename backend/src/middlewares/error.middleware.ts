import { Request, Response, NextFunction } from "express";

const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(error);

  if (error.message === "Email already registered") {
    return res.status(409).json({
      success: false,
      message: error.message,
    });
  }if (error.message === "Invalid Email or Password") {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
  if (error.message === "Unauthenticated") {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }if (error.message === "No user found") {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export default errorMiddleware;