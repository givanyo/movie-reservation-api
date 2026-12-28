import prismaClient from "../../prisma";

class ListMovieService {
  async execute() {
    try {
        const movies = await prismaClient.movie.findMany({
            where: {
                
            }
        })
    } catch (error: any) {}
  }
}

export { ListMovieService };
