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
    // Generate a fresh session
    req.session.regenerate((err) => {
      if (err) {
        return next(err);
      }

      // Associate the session with the logged-in user
      req.session.userId = user.id;

      // Save session in PostgreSQL
      req.session.save((err) => {
        if (err) {
          return next(err);
        }

        return res.status(200).json({
          message: "Login successful",
          data: user,
        });
      });
    });
  } catch (error) {
    next(error);
  }
};