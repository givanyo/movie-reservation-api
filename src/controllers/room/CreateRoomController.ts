import type { Request, Response } from 'express';
import { CreateRoomService } from '../../services/room/CreateRoomService';
export class CreateRoomController {
    async handle(req: Request, res: Response) {
        const { capacity } = req.body;
        const createRoom = new CreateRoomService();
        const roomAndSeats = await createRoom.execute({ capacity: capacity })
        res.status(201).json(roomAndSeats);
    }
}