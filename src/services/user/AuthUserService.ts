import prismaClient from "../../prisma/index";
import jwt from "jsonwebtoken";
import { compare } from "bcrypt";
interface AuthUserInterface {
  username: string;
  password: string;
}

export class AuthUserService {
  async execute(userInfo: AuthUserInterface) {
    const { username, password } = userInfo;
    const user = await prismaClient.user.findFirst({
      where: {
        username: username,
      },
      select: {
        id: true,
        username: true,
        role: true,
        passwordHash: true,
      },
    });

    if (!user) {
      throw new Error("Não existe nenhuma conta com esse nome de usuário");
    }

    const passwordMatches = await compare(password, user.passwordHash);

    if (!passwordMatches) {
      throw new Error("Senha incorreta");
    }

    const token = jwt.sign(
      {
        username: user.username,
      },
      process.env.JWT_SECRET as string,
      { subject: user.id, expiresIn: "30d" },
    );
    return {
      id: user.id,
      username: user.username,
      role: user.role,
      token: token,
    };
  }
}
