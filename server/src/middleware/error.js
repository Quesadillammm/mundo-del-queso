import { ApiError } from "./auth.js";

export function notFound(req, _res, next) {
  next(new ApiError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(error, _req, res, _next) {
  let status = error.status || 500;
  let message = error.message || "Error interno del servidor";
  let errors = error.errors;

  if (error.name === "CastError") {
    status = 400;
    message = "El identificador proporcionado no es válido";
  }

  if (error.name === "ValidationError") {
    status = 422;
    message = "Revisa los datos del formulario";
    errors = Object.fromEntries(
      Object.entries(error.errors).map(([key, value]) => [key, value.message])
    );
  }

  if (error.code === 11000) {
    status = 409;
    message = "Ya existe un registro con esos datos";
    errors = { email: "Este correo ya está registrado" };
  }

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({ message, ...(errors ? { errors } : {}) });
}
