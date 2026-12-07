import prismaClient from "../../prisma/index";

interface CreateRoomInterface {
  capacity: number;
}

const seatCodeLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
export class CreateRoomService {
  private createSeatCodes(capacity: number) {
    let seatCodeArray: string[] = [];
    let seatCount = 0;
    let i = 0;
    while (seatCount < capacity) {
      const rowCapacity = Math.min(9, capacity - seatCount);
      for (let j = 1; j <= rowCapacity; j++) {
        seatCodeArray.push(seatCodeLetters.at(i)! + j);
        seatCount++;
      }
      i++;
    }
    return seatCodeArray;
  }

  async execute(roomInfo: CreateRoomInterface) {
    const { capacity } = roomInfo;
    const roomAndSeats = await prismaClient.$transaction(async (tx) => {
      const room = await tx.movieRoom.create({
        data: {
          capacity: capacity,
        },
        select: {
          id: true,
          number: true,
          capacity: true,
          createdAt: true,
        },
      });

      let seatCodes = this.createSeatCodes(room.capacity);

      const seats = await tx.seat.createMany({
        data: seatCodes.map((seatCode) => {
          return {
            movieRoomId: room.id,
            code: seatCode,
          };
        }),
      });

      return {
        ...room,
        seatCount: seats.count,
      };
    });

    return roomAndSeats;
  }
}
