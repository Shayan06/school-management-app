import jwt from "jsonwebtoken";

export const generateToken = (userId: string,userRole: string) => {
  return jwt.sign(
    { 
      userId,
      userRole 
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "1d"
    }
  );
};