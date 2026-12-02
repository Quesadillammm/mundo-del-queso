import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,72}$/;

export const emailField = z
  .string({ required_error: "El correo es obligatorio" })
  .trim()
  .toLowerCase()
  .regex(emailRegex, "Introduce un correo electrónico válido");

export const passwordField = z
  .string({ required_error: "La contraseña es obligatoria" })
  .regex(
    passwordRegex,
    "La contraseña debe tener al menos 8 caracteres, una letra y un número"
  );

export const nameField = z
  .string({ required_error: "El nombre es obligatorio" })
  .trim()
  .min(2, "El nombre debe tener al menos 2 caracteres")
  .max(60, "El nombre no puede superar los 60 caracteres");

export function parseBody(schema, body) {
  const result = schema.safeParse(body);
  if (result.success) return { data: result.data, errors: null };

  const errors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] || "general";
    if (!errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}
