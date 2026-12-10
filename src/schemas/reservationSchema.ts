import { z } from "zod";
export const createReservationSchema = z.object({
  body: z.object({
    sessionId: z.string({
      error: "É obrigatório fornecer o ID da sessão escolhida",
    }),
    seatId: z.string({
      error: "É obrigatório fornecer o ID do assento escolhido",
    }),
  }),
});

export const confirmReservationSchema = z.object({
  body: z.object({
    reservationId: z.string({
      error: "É obrigatório fornecer o ID da reserva"
    })
  })
})
