import { getProfile } from "../services/user.service";
import { Request, Response, NextFunction } from "express";
export interface AuthRequest extends Request {
  userId?: string;
}
export const userController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if(req.userId){
      const user = await getProfile(req.userId);
      if(user)
        return res.status(200).json({
        success: true,
        message: "User data fetched successfully",
        data: user,
      });
      throw new Error("No user found")
    }
    throw new Error("Unauthenticated")
  } catch (error) {
    next(error);
  }
};