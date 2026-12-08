import { z } from "zod";

export const createSessionSchema = z.object({
  body: z.object({
    movieId: z.string({ error: "É obrigatório fornecer o ID do filme" }),
    roomId: z.string({ error: "É obrigatório fornecer o ID da sala" }),
    startsAt: z.iso.datetime({
      error:
        "A data e hora de início deve ser fornecida de acordo com o padrão RFC 3339",
    }),
  }),
});
