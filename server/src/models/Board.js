import mongoose from "mongoose";

const boardItemSchema = new mongoose.Schema(
  {
    cheese: { type: mongoose.Schema.Types.ObjectId, ref: "Cheese", required: true },
    portion: {
      type: String,
      enum: ["pequena", "media", "grande"],
      default: "media",
    },
  },
  { _id: false }
);

const boardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 70 },
    occasion: { type: String, trim: true, maxlength: 80, default: "Reunión" },
    notes: { type: String, trim: true, maxlength: 400, default: "" },
    items: {
      type: [boardItemSchema],
      validate: {
        validator: (items) => items.length >= 2 && items.length <= 8,
        message: "Una tabla debe tener entre 2 y 8 quesos",
      },
    },
    totalPrice: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Board = mongoose.model("Board", boardSchema);
