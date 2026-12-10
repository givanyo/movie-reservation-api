import type { Request, Response } from "express";
import { CreateReservationService } from "../../services/reservation/CreateReservationService";

export class CreateReservationController {
  async handle(req: Request, res: Response) {
    const { sessionId, seatId } = req.body;
    const createReservation = new CreateReservationService();
    const reservation = await createReservation.execute({
      sessionId: sessionId,
      seatId: seatId,
      userId: req.userId,
    });

    if(reservation?.conflict) {
        return res.status(409).json({
            error: reservation.error
        });
    }

    res.status(201).json(reservation);
  }
}
