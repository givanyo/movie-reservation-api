import type { Request, Response } from "express";
import { ScheduleSessionService } from "../../services/session/ScheduleSessionService";

export class ScheduleSessionController {
  async handle(req: Request, res: Response) {
    const { movieId, roomId, startsAt } = req.body;
    const scheduleSession = new ScheduleSessionService();
    const session = await scheduleSession.execute({
      movieId: movieId,
      roomId: roomId,
      startsAt: startsAt,
    });

    if(session?.conflict) {
      res.status(409).json({
        error: session.error,
        conflictingSession: session.conflictingSession
      });
      return
    }

    res.status(201).json(session)
  }
}
