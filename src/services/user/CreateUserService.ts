import prismaClient from "../../prisma/index";
import { hash } from "bcrypt";
interface CreateUserInterface {
  username: string;
  password: string;
}
export class CreateUserService {
  async execute(userInfo: CreateUserInterface) {
    const { username, password } = userInfo;
    const userAlreadyExists = await prismaClient.user.findFirst({
      where: {
        username: username,
      },
    });

    if (userAlreadyExists) {
      throw new Error('Já existe uma conta com esse nome de usuário')
    }

    const user = await prismaClient.user.create({
      select: {
        id: true,
        username: true,
        createdAt: true,
      },
      data: {
        username: username,
        passwordHash: await hash(password, 8),
      },
    });
    return user
  }
}
