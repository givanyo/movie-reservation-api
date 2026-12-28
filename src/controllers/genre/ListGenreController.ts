import type { Request, Response } from 'express';
import { ListGenreService } from '../../services/genre/ListGenreService';

class ListGenreController { 
    async handle(_: Request, res: Response) {
        const listGenre = new ListGenreService();
        const genres = await listGenre.execute()
        res.status(200).json(genres);
    }
}

export { ListGenreController }