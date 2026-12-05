import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    username: z.string({ message: "O nome de usuário é obrigatório" }),
    password: z.string({ message: "A senha é obrigatória" }).min(8, { message: "A senha deve ter no mínimo 8 caracteres"}),
  }),
});
