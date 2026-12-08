import prismaClient from "../../prisma/index";
import { addMinutes, formatRFC3339, isFuture } from "date-fns";
interface ScheduleSessionInterface {
  movieId: string;
  roomId: string;
  startsAt: string;
}

export class ScheduleSessionService {
  async execute(sessionInfo: ScheduleSessionInterface) {
    const { movieId, roomId, startsAt } = sessionInfo;
    const scheduledSession = await prismaClient.$transaction(async (tx) => {
      if(!isFuture(startsAt)) {
        throw new Error("A sessão deve ser programada para data e hora futuras")
      }
      
      await tx.movieSession.updateMany({
        where: {
          endsAt: {
            lt: formatRFC3339(new Date()),
          },
          finished: false,
        },
        data: {
          finished: true,
        },
      });

      const movie = await tx.movie.findFirst({
        where: {
          id: movieId,
        },
        select: {
          title: true,
          durationMinutes: true,
        },
      });

      if (!movie) {
        throw new Error("Não foi possível encontrar o filme selecionado");
      }

      const room = await tx.movieRoom.findFirst({
        where: {
          id: roomId,
        },
        select: {
          number: true,
        },
      });

      if (!room) {
        throw new Error("Não foi possível encontrar a sala selecionada");
      }

      const endOfSession = addMinutes(startsAt, movie.durationMinutes);

      const conflictingSession = await tx.movieSession.findFirst({
        where: {
          roomId: roomId,

          startsAt: {
            lt: endOfSession,
          },

          endsAt: {
            gt: startsAt,
          },
          finished: false,
        }, select: {
          id: true,
          startsAt: true,
          endsAt: true,
        },
      });

      if (conflictingSession) {
        return {
          conflict: true,
          error: "A nova sessão não foi criada porque entraria em conflito com uma sessão existente",
          conflictingSession: conflictingSession,
        }
      }

      const session = await tx.movieSession.create({
        data: {
          movieId: movieId,
          roomId: roomId,
          startsAt: startsAt,
          endsAt: endOfSession,
        },
        select: {
          startsAt: true,
          endsAt: true,
        },
      });

      return {
        roomNumber: room.number,
        movieTitle: movie.title,
        durationMinutes: movie.durationMinutes,
        ...session,
      };
    });
    
    return scheduledSession;
  }
}
