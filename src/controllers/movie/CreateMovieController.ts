import type { Request, Response } from "express";
import { CreateMovieService } from "../../services/movie/CreateMovieService";

export class CreateMovieController {
  async handle(req: Request, res: Response) {
    const { title, description, durationMinutes, genreId } = req.body;
    const createMovie = new CreateMovieService();
    const movie = await createMovie.execute({
      title: title,
      description: description,
      durationMinutes: durationMinutes,
      genreId: genreId,
    });

    res.status(201).json(movie);
  }
}
