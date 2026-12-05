import type { Request, Response } from "express";
import { CreateUserService } from "../../services/user/CreateUserService";

export class CreateUserController {
  async handle(req: Request, res: Response) {
    const createUser = new CreateUserService();
    const user = await createUser.execute(req.body);
    res.status(201).json(user);
  }
}
