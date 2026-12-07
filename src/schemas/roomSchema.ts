import { z } from "zod";

export const createRoomSchema = z.object({
  body: z.object({
    capacity: z
      .int({ error: "É obrigatório fornecer a capacidade da sala" })
      .min(9, { error: "A sala deve ter no mínimo 9 assentos" })
      .max(90, { error: "A sala deve ter no máximo 90 assentos" })
  }),
});
