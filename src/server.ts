import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { router } from "./routes";

const app = express();
const PORT = 3333;
app.use(express.json());
app.use(router);

app.use((error: Error, _: Request, res: Response, next: NextFunction) => {
  if (error instanceof Error) {
    return res.status(400).json({ error: error.message });
  }
  return res.status(500).json({ error: "Erro interno do servidor" });
});

app.listen(PORT, () => {
  console.log("servidor rodando");
});
