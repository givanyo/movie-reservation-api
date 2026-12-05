import type { Request, Response } from "express";
import { AuthUserService } from "../../services/user/AuthUserService";

export class AuthUserController {
  async handle(req: Request, res: Response) {
    const { username, password } = req.body;
    const authUser = new AuthUserService();
    const user = await authUser.execute({
      username: username,
      password: password,
    });

    res.status(200).json(user);
  }
}
