import mongoose from "mongoose";

export const CHEESE_CATEGORIES = ["fresco", "semimadurado", "madurado", "azul"];
export const MILK_TYPES = ["vaca", "oveja", "cabra", "bufala", "mixta"];

const cheeseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del queso es obligatorio"],
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      required: true,
      enum: CHEESE_CATEGORIES,
      index: true,
    },
    milk: { type: String, enum: MILK_TYPES, default: "vaca" },
    origin: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    weight: { type: String, default: "250 g" },
    intensity: { type: Number, min: 1, max: 5, default: 3 },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    image: { type: String, default: "/images/queso.jpg" },
    stock: { type: Number, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
    pairings: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

cheeseSchema.index({ name: "text", description: "text", origin: "text" });

export const Cheese = mongoose.model("Cheese", cheeseSchema);
