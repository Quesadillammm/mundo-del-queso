import { z } from "zod";
import { Order, ORDER_STATUSES } from "../models/Order.js";
import { Cheese } from "../models/Cheese.js";
import { Board } from "../models/Board.js";
import { ApiError } from "../middleware/auth.js";
import { parseBody } from "../utils/validators.js";

const FREE_SHIPPING_FROM = 250000;
const SHIPPING_COST = 22000;

const orderSchema = z.object({
  items: z
    .array(
      z.object({
        cheeseId: z.string().min(1),
        qty: z.coerce.number().int().min(1).max(20).default(1),
      })
    )
    .optional()
    .default([]),
  boardIds: z.array(z.string()).optional().default([]),
  shippingAddress: z.object({
    street: z.string().trim().min(5, "Indica la dirección de entrega"),
    city: z.string().trim().min(2, "Indica la ciudad"),
    phone: z
      .string()
      .trim()
      .min(6, "Indica un teléfono de contacto")
      .max(25, "Teléfono demasiado largo"),
  }),
});

function buildReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const random = Math.random().toString(36).toUpperCase().slice(2, 4);
  return `MQ-${stamp}${random}`;
}

export async function listOrders(req, res) {
  const filter = req.user.role === "admin" ? {} : { user: req.user._id };
  if (req.query.status && ORDER_STATUSES.includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  res.json({ orders });
}

export async function createOrder(req, res) {
  const { data, errors } = parseBody(orderSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del pedido", errors);

  if (data.items.length === 0 && data.boardIds.length === 0) {
    throw new ApiError(422, "Tu pedido está vacío", {
      items: "Añade al menos un queso o una tabla",
    });
  }

  const orderItems = [];

  if (data.items.length > 0) {
    const cheeses = await Cheese.find({
      _id: { $in: data.items.map((item) => item.cheeseId) },
    });
    const byId = new Map(cheeses.map((cheese) => [String(cheese._id), cheese]));

    for (const item of data.items) {
      const cheese = byId.get(String(item.cheeseId));
      if (!cheese) throw new ApiError(400, "Uno de los quesos ya no está disponible");
      if (cheese.stock < item.qty) {
        throw new ApiError(409, `No hay stock suficiente de ${cheese.name}`);
      }
      orderItems.push({
        kind: "queso",
        ref: cheese._id,
        name: cheese.name,
        image: cheese.image,
        unitPrice: cheese.price,
        qty: item.qty,
      });
    }
  }

  if (data.boardIds.length > 0) {
    const boards = await Board.find({
      _id: { $in: data.boardIds },
      user: req.user._id,
    });
    for (const board of boards) {
      orderItems.push({
        kind: "tabla",
        ref: board._id,
        name: `Tabla "${board.name}"`,
        image: "/images/tabla.jpg",
        unitPrice: board.totalPrice,
        qty: 1,
      });
    }
  }

  if (orderItems.length === 0) {
    throw new ApiError(400, "No se pudo preparar el pedido");
  }

  const subtotal = Math.round(
    orderItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)
  );
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const order = await Order.create({
    user: req.user._id,
    reference: buildReference(),
    items: orderItems,
    subtotal,
    shipping,
    total,
    shippingAddress: data.shippingAddress,
  });

  // Descontar stock de forma atómica
  for (const item of orderItems.filter((item) => item.kind === "queso")) {
    await Cheese.updateOne(
      { _id: item.ref, stock: { $gte: item.qty } },
      { $inc: { stock: -item.qty } }
    );
  }

  res.status(201).json({
    message: `Pedido ${order.reference} creado correctamente`,
    order,
  });
}

export async function updateOrderStatus(req, res) {
  const { status } = req.body;
  if (!ORDER_STATUSES.includes(status)) {
    throw new ApiError(422, "Estado de pedido no válido");
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { returnDocument: "after" }
  ).populate("user", "name email");
  if (!order) throw new ApiError(404, "Pedido no encontrado");

  res.json({ message: "Estado del pedido actualizado", order });
}

export async function cancelOrder(req, res) {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError(404, "Pedido no encontrado");
  if (order.status !== "pendiente") {
    throw new ApiError(409, "Solo puedes cancelar pedidos pendientes");
  }

  order.status = "cancelado";
  await order.save();

  for (const item of order.items.filter((item) => item.kind === "queso")) {
    await Cheese.updateOne({ _id: item.ref }, { $inc: { stock: item.qty } });
  }

  res.json({ message: "Pedido cancelado", order });
}
