import prisma from "../config/database"

export const getAllRoles = async () => {
    const roles = await prisma.userRoles.findMany()
    return roles;
}