import { getStidents } from "../services/student.service";
import { Request, Response, NextFunction } from "express";
export interface AuthRequest extends Request {
  userId?: string;
}
export const studentController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if(req.userId){
      const user = await getStidents();
      if(user)
        return res.status(200).json({
        success: true,
        message: "Student data fetched successfully",
        data: user,
      });
      throw new Error("No Student found")
    }
    throw new Error("Unauthenticated")
  } catch (error) {
    next(error);
  }
};