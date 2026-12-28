import { z } from "zod";

export const createMovieSchema = z.object({
  body: z.object({
    title: z
      .string({ error: "É obrigatório fornecer o título do filme" })
      .min(3, { error: "O título deve ter no mínimo 3 caracteres" })
      .max(50, { error: "O título não deve ultrapassar 50 caracteres" }),
    description: z
      .string({
        error: "É obrigatório fornecer a descrição do filme",
      })
      .max(240, {
        error: "A descrição não deve ultrapassar 240 caracteres",
      }),
    durationMinutes: z
      .int({ error: "É obrigatório fornecer a duração do filme" })
      .min(1, { error: "O filme não pode durar menos de um minuto" })
      .max(360, { error: "O filme não deve ultrapassar 6 horas de duração" }),
    genreId: z.string({ error: "É obrigatório fornecer o gênero do filme" }),
  }),
});

export const listMovieSchema = z.object({
  query: z.object({
    disabled: z.enum(["true", "false"], { error: "O valor de disabled deve ser true ou false"}).optional()
  })
})
