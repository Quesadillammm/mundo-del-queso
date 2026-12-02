import mongoose from "mongoose";

export const ORDER_STATUSES = [
  "pendiente",
  "preparando",
  "enviado",
  "entregado",
  "cancelado",
];

const orderItemSchema = new mongoose.Schema(
  {
    kind: { type: String, enum: ["queso", "tabla"], default: "queso" },
    ref: { type: mongoose.Schema.Types.ObjectId },
    name: { type: String, required: true },
    image: { type: String, default: "" },
    unitPrice: { type: Number, required: true, min: 0 },
    qty: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    reference: { type: String, required: true, unique: true },
    items: {
      type: [orderItemSchema],
      validate: {
        validator: (items) => items.length > 0,
        message: "El pedido debe incluir al menos un producto",
      },
    },
    subtotal: { type: Number, required: true, min: 0 },
    shipping: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "pendiente",
      index: true,
    },
    shippingAddress: {
      street: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
