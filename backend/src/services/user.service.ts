import prisma from "../config/database"

export const getProfile = async (userId : string) =>{
    const user = await prisma.user.findUnique({
        where : {
            id : userId
        },
        select : {
            id:true,
            name:true,
            email:true,
            role:true,
            updatedAt:true,
            createdAt:true
        }
    })
    return user
}