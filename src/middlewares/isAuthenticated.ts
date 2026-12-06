import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
interface Payload {
  sub: string;
}
export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: "Token JWT não fornecido" });
  }

  const [, token] = authorization.split(" ");
  try {
    const { sub } = jwt.verify(
      token!,
      process.env.JWT_SECRET as string,
    ) as Payload;
    req.userId = sub;
  } catch (error) {
    return res.status(401).json({ error: "Token JWT inválido" });
  }
  next();
};
