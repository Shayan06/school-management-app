import { Response, NextFunction } from "express";
import  prisma  from "../config/database";
import { AuthRequest } from "./auth.middleware";

export const authorize = (permissionName: string) => {
  return async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    try {
      if (!req.userId) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      const user = await prisma.user.findUnique({
        where: {
          id: req.userId,
        },
        select: {
          role: {
            select: {
              permissions: {
                select: {
                  permission: {
                    select: {
                      permissionName: true,
                    },
                  },
                },
              },
            },
          },
        },
      });

      if (!user) {
        return res.status(401).json({
          message: "User not found",
        });
      }

      const permissions = user.role.permissions.map(
        (rp) => rp.permission.permissionName
      );

      if (!permissions.includes(permissionName)) {
        return res.status(403).json({
          message: "You don't have permission to perform this action",
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};