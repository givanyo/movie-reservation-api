import prismaClient from "../../prisma/index";
import { Role } from "../../generated/prisma/enums";
import { formatRFC3339, isBefore } from "date-fns";
interface CreateReservationInterface {
  sessionId: string;
  seatId: string;
  userId: string;
}
export class CreateReservationService {
  async execute({ sessionId, seatId, userId }: CreateReservationInterface) {
    const reservation = await prismaClient.$transaction(async (tx) => {
      const isClient = await tx.user.findFirst({
        where: {
          id: userId,
          role: Role.CLIENT,
        },
      });

      if (!isClient) {
        throw new Error("Você não pode criar uma reserva");
      }

      const session = await tx.movieSession.findFirst({
        where: {
          id: sessionId,
        },
        select: {
          id: true,
          startsAt: true,
          room: {
            select: {
              id: true,
              number: true,
            },
          },
          movie: {
            select: {
              title: true,
            },
          },
        },
      });
      
      if (!session) {
        throw new Error("Não foi possível encontrar a sessão selecionada");
      }

      const currentDate = formatRFC3339(new Date())

      if (isBefore(session?.startsAt, currentDate)) {
        throw new Error("A sessão selecionada já aconteceu")
      }

      const reservationUnavailable = await tx.reservation.findFirst({
        where: {
          sessionSeat: {
            sessionId: sessionId,
            seatId: seatId,
          },
        },
      });

      if (reservationUnavailable) {
        return {
          conflict: true,
          error: "O assento selecionado já foi reservado",
        };
      }

      const seat = await tx.seat.findFirst({
        where: {
          movieRoomId: session.room.id,
          id: seatId,
        },
        select: {
          code: true,
        },
      });

      if (!seat) {
        throw new Error("Não foi possível encontrar o assento selecionado");
      }

      const sessionSeat = await tx.sessionSeat.create({
        data: {
          sessionId: sessionId,
          seatId: seatId,
        },
        select: {
          id: true,
        },
      });

      const reservation = await tx.reservation.create({
        data: {
          sessionSeatId: sessionSeat.id,
          userId: userId,
        },
        select: {
          userId: true,
          sessionSeatId: true,
          status: true,
        },
      });

      return {
        userId: reservation.userId,
        movie: session.movie.title,
        sessionStartsAt: session.startsAt,
        roomNumber: session.room.number,
        seatCode: seat.code,
        status: reservation.status,
      };
    });

    return reservation;
  }
}
