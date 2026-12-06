import type { Request, Response, NextFunction } from "express";
import prismaClient from "../prisma/index";
import { Role } from "../generated/prisma/enums";
export const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const { userId } = req;
    const user = await prismaClient.user.findFirst({
        where: {
            id: userId
        },
        select: {
            role: true,
            isActive: true
        }
    
    })

    if(user!.role !== Role.ADMIN  || user!.isActive === false ) {
        return res.status(401).json({ error: "Você não tem permissão para realizar esta ação"})
    }

    next()
}