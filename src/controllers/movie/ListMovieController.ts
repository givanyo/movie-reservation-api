
import type { Request, Response } from 'express';
import { ListMovieService } from '../../services/movie/ListMovieService';

class ListMovieController {
    async handle(req: Request, res: Response) {
        const disabled = req.query.disabled as string;
        const listMovies = new ListMovieService();
        const movies = await listMovies.execute(disabled);
        res.status(200).json(movies);
    }
}

export { ListMovieController }