import { Request, Response, NextFunction } from "express";
import { signup,login } from "../services/auth.service";

export const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await signup(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });

  } catch (error) {
    next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await login(req.body);
    res.status(201).json({
      success: true,
      message: "Login Successful",
      data: user,
    });

  } catch (error) {
    next(error);
  }
};