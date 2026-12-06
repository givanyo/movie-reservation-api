import prismaClient from "../../prisma/index";
interface CreateGenreInterface {
  name: string;
}

const titleCase = (str: string) => {
  return str
    .split(" ")
    .map((word) => {
      const lowerCase = word.toLowerCase();
      return lowerCase.charAt(0).toUpperCase() + lowerCase.slice(1);
    })
    .join(" ");
};
export class CreateGenreService {
  async execute(genreInfo: CreateGenreInterface) {
    const { name } = genreInfo;
    const genreAlreadyExists = await prismaClient.genre.findFirst({
      where: {
        name: titleCase(name),
      },
    });

    if (genreAlreadyExists) {
      throw new Error(`O gênero ${name} já existe`);
    }

    const genre = await prismaClient.genre.create({
      data: {
        name: titleCase(name),
      },
      select: {
        name: true,
        createdAt: true,
      },
    });

    return genre;
  }
}
