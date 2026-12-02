import { z } from "zod";
import { Cheese, CHEESE_CATEGORIES, MILK_TYPES } from "../models/Cheese.js";
import { ApiError } from "../middleware/auth.js";
import { parseBody } from "../utils/validators.js";

const cheeseSchema = z.object({
  name: z.string().trim().min(2, "El nombre es obligatorio").max(80),
  category: z.enum(CHEESE_CATEGORIES),
  milk: z.enum(MILK_TYPES).default("vaca"),
  origin: z.string().trim().min(2, "Indica el origen del queso"),
  price: z.coerce.number().min(0.5, "El precio debe ser mayor que 0"),
  weight: z.string().trim().max(30).default("250 g"),
  intensity: z.coerce.number().int().min(1).max(5).default(3),
  description: z
    .string()
    .trim()
    .min(20, "La descripción debe tener al menos 20 caracteres")
    .max(600),
  image: z.string().trim().min(1, "La imagen es obligatoria"),
  stock: z.coerce.number().int().min(0).default(0),
  featured: z.coerce.boolean().default(false),
  pairings: z
    .union([z.array(z.string()), z.string()])
    .optional()
    .transform((value) => {
      if (!value) return [];
      const list = Array.isArray(value) ? value : value.split(",");
      return list.map((item) => item.trim()).filter(Boolean).slice(0, 6);
    }),
});

export async function listCheeses(req, res) {
  const { q, category, milk, featured, sort } = req.query;
  const filter = {};

  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { origin: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
    ];
  }
  if (category && CHEESE_CATEGORIES.includes(category)) filter.category = category;
  if (milk && MILK_TYPES.includes(milk)) filter.milk = milk;
  if (featured === "true") filter.featured = true;

  const sortMap = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    name_asc: { name: 1 },
    intensity_desc: { intensity: -1 },
    newest: { createdAt: -1 },
  };

  const cheeses = await Cheese.find(filter).sort(sortMap[sort] || sortMap.newest);
  res.json({ cheeses, total: cheeses.length });
}

export async function getCheese(req, res) {
  const cheese = await Cheese.findById(req.params.id);
  if (!cheese) throw new ApiError(404, "Queso no encontrado");
  res.json({ cheese });
}

export async function createCheese(req, res) {
  const { data, errors } = parseBody(cheeseSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del queso", errors);

  const cheese = await Cheese.create(data);
  res.status(201).json({ message: "Queso añadido al catálogo", cheese });
}

export async function updateCheese(req, res) {
  const { data, errors } = parseBody(cheeseSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del queso", errors);

  const cheese = await Cheese.findByIdAndUpdate(req.params.id, data, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!cheese) throw new ApiError(404, "Queso no encontrado");
  res.json({ message: "Queso actualizado", cheese });
}

export async function deleteCheese(req, res) {
  const cheese = await Cheese.findByIdAndDelete(req.params.id);
  if (!cheese) throw new ApiError(404, "Queso no encontrado");
  res.json({ message: "Queso eliminado del catálogo" });
}
