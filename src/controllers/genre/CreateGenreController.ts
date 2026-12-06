import type { Request, Response } from 'express';
import { CreateGenreService } from '../../services/genre/CreateGenreService';

export class CreateGenreController {
    async handle(req: Request, res: Response) {
        const { name } = req.body;
        const createGenre = new CreateGenreService();
        const genre = await createGenre.execute({ name: name})
        res.status(201).json(genre);
    }
}