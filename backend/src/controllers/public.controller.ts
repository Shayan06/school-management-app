import { Request, Response, NextFunction } from "express";
import { getAllRoles } from "../services/public.service";

export const rolesController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const roles = await getAllRoles();
    res.status(201).json({
      success: true,
      message: "Roles fetched successfully",
      data: roles,
    });

  } catch (error) {
    next(error);
  }
};