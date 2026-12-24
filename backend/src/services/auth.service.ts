import prisma from "../config/database";
import bcrypt from "bcrypt";
import { sendWelcomeEmail } from "./email.service";
import { generateToken } from "../utils/jwt";
import { UserRoleNames } from "@prisma/client";
interface SignupData {
  schoolName: string;
  email: string;
  password: string;
}
interface SigninData {
  email: string;
  password: string;
}
const saltRounds = 10
export const signup = async (data: SignupData) => {
  if(!data.email || !data.schoolName || !data.password){
    throw new Error("All fields required");
  }

  const userExist = await prisma.user.findUnique({
    where : {
      email : data.email
    }
  });
  if(userExist){
    throw new Error("Email already registered");
  }
  const hashedPassword = await bcrypt.hash(data.password, saltRounds);
  const school = await prisma.school.create(
    {
      data : {
        name : data.schoolName
      }
    }
  )
  const defaultRoleId = await prisma.userRoles.findUnique({
    where : {
          role : "ADMIN"
        },
        select: {
          id: true
        }
      } 
  )
  if(!defaultRoleId){
    throw new Error("something went wrong")
  }
  const user = await prisma.user.create(
    {
      data:{
              email:data.email,
              roleId: defaultRoleId.id,
              password:hashedPassword
      },
      select:{
        id:true,
        name:true,
        email:true,
        role:true,
        updatedAt:true,
        createdAt:true,
        school:true
      }
    }
  )
  await sendWelcomeEmail(user.email);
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
      const token = generateToken(user.id);
      const { password, ...data} = user;
      return {user: data,token};
    }
  }
  throw new Error("Invalid Email or Password");
}


