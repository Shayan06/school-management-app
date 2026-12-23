import { UserRole } from "@prisma/client";
import prisma from "../config/database";
import bcrypt from "bcrypt";
import { sendWelcomeEmail } from "./email.service";
import { generateToken } from "../utils/jwt";
interface SignupData {
  name: string;
  email: string;
  role: UserRole;
  password: string;
}
interface SigninData {
  email: string;
  password: string;
}
const saltRounds = 10
export const signup = async (data: SignupData) => {
  const userExist = await prisma.user.findUnique({
    where : {
      email : data.email
    }
  });
  if(userExist){
    throw new Error("Email already registered");
  }
  const hashedPassword = await bcrypt.hash(data.password, saltRounds);
  const user = await prisma.user.create(
    {
      data:{
              name:data.name,
              email:data.email,
              role:data.role,
              password:hashedPassword
      },
      select:{
        id:true,
        name:true,
        email:true,
        role:true,
        updatedAt:true,
        createdAt:true
      }
    }
  )
  await sendWelcomeEmail(user.email, user.name);
  return user;
};


export const login = async ( data: SigninData) => {
  const user =  await prisma.user.findUnique(
    {
      where : {
        email : data.email
      }
    }
  )
  if(user){
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if(isPasswordValid){
      const token = generateToken(user.id,user.role);
      const { password, ...data} = user;
      return {user: data,token};
    }
  }
  throw new Error("Invalid Email or Password");
}


