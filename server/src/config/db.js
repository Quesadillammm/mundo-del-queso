import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  mongoose.set("strictQuery", true);
  try {
    const conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`MongoDB conectado: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error("No se pudo conectar con MongoDB:", error.message);
    console.error(
      "Comprueba que el servidor MongoDB esté activo y que MONGODB_URI sea correcta."
    );
    process.exit(1);
  }
}
