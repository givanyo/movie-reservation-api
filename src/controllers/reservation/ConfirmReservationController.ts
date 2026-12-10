import type { Request, Response } from "express";
import { ConfirmReservationService } from "../../services/reservation/ConfirmReservationService";

export class ConfirmReservationController {
  async handle(req: Request, res: Response) {
    const { reservationId } = req.body;
    const confirmReservation = new ConfirmReservationService();
    const reservation = await confirmReservation.execute({
      reservationId: reservationId,
      userId: req.userId,
    });

    res.status(200).json(reservation);
  }
}
