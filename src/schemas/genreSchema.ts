import { z } from "zod";

export const createGenreSchema = z.object({
  body: z.object({
    name: z
      .string({ error: "É obrigatório fornecer o nome do gênero" })
      .max(30, {
        error: "O nome do gênero não deve ultrapassar 30 caracteres",
      }),
  }),
});
