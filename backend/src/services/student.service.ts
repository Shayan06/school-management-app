import prisma from "../config/database"

export const getStidents = async () => {
    const roles = await prisma.user.findMany({
        where : {
            role : {
                role: "STUDENT"
            }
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
    })
    return roles;
}