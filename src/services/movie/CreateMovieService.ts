import prismaClient from "../../prisma/index";

interface CreateMovieInterface {
  title: string;
  description: string;
  durationMinutes: number;
  genreId: string;
}
export class CreateMovieService {
  async execute(movieInfo: CreateMovieInterface) {
    const { title, description, durationMinutes, genreId } = movieInfo;
    const genreExists = await prismaClient.genre.findFirst({
      where: {
        id: genreId,
      },
    });

    if (!genreExists) {
      throw new Error(
        "Não foi possível atribuir o filme ao gênero selecionado",
      );
    }

    const movie = await prismaClient.movie.create({
      data: {
        title: title,
        description: description,
        durationMinutes: durationMinutes,
        genreId: genreId,
        posterPath: "", // adicionar feature de imagens depois
      },
      select: {
        title: true,
        durationMinutes: true,
        genre: true,
        createdAt: true
      },
    });
    return movie;
  }
}
