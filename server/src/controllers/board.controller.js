import { z } from "zod";
import { Board } from "../models/Board.js";
import { Cheese } from "../models/Cheese.js";
import { ApiError } from "../middleware/auth.js";
import { parseBody } from "../utils/validators.js";

const PORTION_FACTOR = { pequena: 1, media: 1.5, grande: 2.2 };

const boardSchema = z.object({
  name: z.string().trim().min(2, "Ponle un nombre a tu tabla").max(70),
  occasion: z.string().trim().max(80).optional().default("Reunión"),
  notes: z.string().trim().max(400).optional().default(""),
  items: z
    .array(
      z.object({
        cheese: z.string().min(1),
        portion: z.enum(["pequena", "media", "grande"]).default("media"),
      })
    )
    .min(2, "Selecciona al menos 2 quesos")
    .max(8, "Una tabla puede tener como máximo 8 quesos"),
});

async function priceBoard(items) {
  const ids = items.map((item) => item.cheese);
  const cheeses = await Cheese.find({ _id: { $in: ids } });
  const byId = new Map(cheeses.map((cheese) => [String(cheese._id), cheese]));

  let totalPrice = 0;
  for (const item of items) {
    const cheese = byId.get(String(item.cheese));
    if (!cheese) throw new ApiError(400, "Uno de los quesos seleccionados no existe");
    totalPrice += cheese.price * (PORTION_FACTOR[item.portion] || 1);
  }
  return Math.round(totalPrice);
}

export async function listBoards(req, res) {
  const filter = req.user.role === "admin" && req.query.all === "true" ? {} : { user: req.user._id };
  const boards = await Board.find(filter)
    .populate("items.cheese", "name image price category")
    .sort({ createdAt: -1 });
  res.json({ boards });
}

export async function createBoard(req, res) {
  const { data, errors } = parseBody(boardSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos de la tabla", errors);

  const board = await Board.create({
    ...data,
    user: req.user._id,
    totalPrice: await priceBoard(data.items),
  });

  const populated = await board.populate("items.cheese", "name image price category");
  res.status(201).json({ message: "Tabla guardada correctamente", board: populated });
}

export async function updateBoard(req, res) {
  const { data, errors } = parseBody(boardSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos de la tabla", errors);

  const board = await Board.findOne({ _id: req.params.id, user: req.user._id });
  if (!board) throw new ApiError(404, "Tabla no encontrada");

  Object.assign(board, data, { totalPrice: await priceBoard(data.items) });
  await board.save();
  const populated = await board.populate("items.cheese", "name image price category");
  res.json({ message: "Tabla actualizada", board: populated });
}

export async function deleteBoard(req, res) {
  const board = await Board.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!board) throw new ApiError(404, "Tabla no encontrada");
  res.json({ message: "Tabla eliminada" });
}
