import { z } from "zod";
import { User } from "../models/User.js";
import { Cheese } from "../models/Cheese.js";
import { Order } from "../models/Order.js";
import { Board } from "../models/Board.js";
import { ApiError } from "../middleware/auth.js";
import { publicUser } from "../utils/token.js";
import {
  emailField,
  nameField,
  parseBody,
  passwordField,
} from "../utils/validators.js";

export async function getStats(_req, res) {
  const [users, products, orders, boards, revenueAgg, statusAgg, categoryAgg, lowStock, recentOrders] =
    await Promise.all([
      User.countDocuments(),
      Cheese.countDocuments(),
      Order.countDocuments(),
      Board.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: "cancelado" } } },
        { $group: { _id: null, total: { $sum: "$total" } } },
      ]),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Cheese.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
      Cheese.find({ stock: { $lte: 8 } }).sort({ stock: 1 }).limit(5),
      Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .limit(6),
    ]);

  const statusCounts = Object.fromEntries(
    ["pendiente", "preparando", "enviado", "entregado", "cancelado"].map((status) => [
      status,
      statusAgg.find((item) => item._id === status)?.count || 0,
    ])
  );

  res.json({
    stats: {
      users,
      products,
      orders,
      boards,
      revenue: revenueAgg[0]?.total || 0,
      statusCounts,
      categories: categoryAgg.map((item) => ({
        category: item._id,
        count: item.count,
      })),
      lowStock,
      recentOrders,
    },
  });
}

export async function listUsers(req, res) {
  const { q, role } = req.query;
  const filter = {};
  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { email: { $regex: q, $options: "i" } },
    ];
  }
  if (role === "admin" || role === "user") filter.role = role;

  const users = await User.find(filter).sort({ createdAt: -1 });
  const admins = await User.countDocuments({ role: "admin" });
  res.json({ users: users.map(publicUser), admins });
}

const roleSchema = z.object({
  role: z.enum(["admin", "user"]),
});

export async function updateUserRole(req, res) {
  const { data, errors } = parseBody(roleSchema, req.body);
  if (errors) throw new ApiError(422, "Rol no válido", errors);

  if (String(req.user._id) === req.params.id && data.role !== "admin") {
    throw new ApiError(400, "No puedes quitarte a ti mismo el rol de administrador");
  }

  const target = await User.findById(req.params.id);
  if (!target) throw new ApiError(404, "Usuario no encontrado");

  if (target.role === "admin" && data.role === "user") {
    const admins = await User.countDocuments({ role: "admin" });
    if (admins <= 1) {
      throw new ApiError(409, "Debe existir al menos un administrador");
    }
  }

  target.role = data.role;
  await target.save();
  res.json({ message: "Rol actualizado", user: publicUser(target) });
}

export async function deleteUser(req, res) {
  if (String(req.user._id) === req.params.id) {
    throw new ApiError(400, "No puedes eliminar tu propia cuenta desde el panel");
  }

  const target = await User.findById(req.params.id);
  if (!target) throw new ApiError(404, "Usuario no encontrado");

  if (target.role === "admin") {
    const admins = await User.countDocuments({ role: "admin" });
    if (admins <= 1) {
      throw new ApiError(409, "Debe existir al menos un administrador");
    }
  }

  await Promise.all([
    Order.deleteMany({ user: target._id }),
    Board.deleteMany({ user: target._id }),
    target.deleteOne(),
  ]);

  res.json({ message: "Usuario eliminado correctamente" });
}

const newUserSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
  role: z.enum(["admin", "user"]).default("user"),
});

export async function createUser(req, res) {
  const { data, errors } = parseBody(newUserSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del usuario", errors);

  const existing = await User.findOne({ email: data.email });
  if (existing) {
    throw new ApiError(409, "Ya existe una cuenta con este correo", {
      email: "Este correo ya está registrado",
    });
  }

  const user = await User.create({
    name: data.name,
    email: data.email,
    role: data.role,
    passwordHash: await User.hashPassword(data.password),
  });

  res.status(201).json({
    message: `${data.role === "admin" ? "Administrador" : "Usuario"} creado correctamente`,
    user: publicUser(user),
  });
}
