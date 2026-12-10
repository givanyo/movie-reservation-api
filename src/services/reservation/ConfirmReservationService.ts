import { ReservationStatus } from "../../generated/prisma/enums";
import { formatRFC3339 } from "date-fns";
import prismaClient from "../../prisma/index";

interface ConfirmReservationInterface {
  reservationId: string;
  userId: string;
}
export class ConfirmReservationService {
  async execute({ reservationId, userId }: ConfirmReservationInterface) {
    const confirmReservation = await prismaClient.$transaction(
      async (tx) => {
        const isProprietary = await tx.reservation.findFirst({
            where: {
                id: reservationId,
                userId: userId,
            },
            select: {
                id: true,
                sessionSeatId: true
            }
        })
        if(!isProprietary) {
            throw new Error("Você não tem permissão para confirmar essa reserva")
        }

        const isPending = await tx.reservation.findFirst({
            where: {
                id: reservationId,
                status: ReservationStatus.PENDING
            }
        })

        if(!isPending) {
            throw new Error("Apenas reservas pendentes podem ser confirmadas")
        }

        const sessionStarted = await tx.sessionSeat.findFirst({
            where: {
                id: isProprietary.sessionSeatId,
                session: {
                    startsAt: {
                        lt: formatRFC3339(new Date())
                    }
                }
            }
        })

        if(sessionStarted) {
            throw new Error("A sessão atrelada à essa reserva está acontecendo ou já foi finalizada")
        }

        const reservation = await tx.reservation.update({
            where: {
                id: reservationId,
            },
            data: {
                status: ReservationStatus.CONFIRMED
            },
            select: {
                id: true,
                status: true
            }
        })

        return {
            reservationId: reservation.id,
            status: reservation.status
        }
      },
        
    );
    return confirmReservation
  }
}
