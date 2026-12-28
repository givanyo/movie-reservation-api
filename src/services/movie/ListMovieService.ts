import prismaClient from "../../prisma";

class ListMovieService {
  async execute(listDisabledMovies: string) {
    try {
        const movies = await prismaClient.movie.findMany({
            where: {
                disabled: listDisabledMovies === "true"
            },
            select: {
                id: true,
                title: true,
                description: true,
                posterPath: true,
                durationMinutes: true,
                disabled: true,
                genre: {
                    select: {
                        id: true,
                        name: true,
                    }
                },
            },
            orderBy: {
                createdAt: "desc"
            }
        })
        return movies;
    } catch (error: any) {
        console.log(error.message);
        throw new Error("Não foi possível listar os filmes")
    }
  }
}

export { ListMovieService };
