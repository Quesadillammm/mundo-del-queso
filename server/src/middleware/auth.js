import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";

export class ApiError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export async function requireAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) throw new ApiError(401, "Debes iniciar sesión para continuar");

    let payload;
    try {
      payload = jwt.verify(token, env.jwtSecret);
    } catch {
      throw new ApiError(401, "Tu sesión ha expirado. Vuelve a iniciar sesión");
    }

    const user = await User.findById(payload.sub);
    if (!user) throw new ApiError(401, "La cuenta asociada a esta sesión no existe");

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Debes iniciar sesión para continuar"));
    }
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, "No tienes permisos para acceder a este recurso")
      );
    }
    next();
  };
}
