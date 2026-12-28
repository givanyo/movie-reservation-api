import prismaClient from "../../prisma";

class ListGenreService {
  async execute() {
    try {
      const genres = await prismaClient.genre.findMany({
        select: {
          id: true,
          name: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return genres;
    } catch (error: any) {
      console.log(error.message);
      throw new Error("Erro ao listar gêneros");
    }
  }
}

export { ListGenreService };
