import { Request, Response, NextFunction } from "express";
import { getProfile } from "../services/user.service";

export const getProfileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try{
      if(req.session.userId){
          const user = await getProfile(req.session.userId);
          if(user)
            return res.status(200).json({
            success: true,
            data: user
          })
          throw new Error("Content Not found")
      }
      throw new Error("Unauthenticated")
  }catch(error){
    next(error);
  }
};