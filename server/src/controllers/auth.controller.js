import { z } from "zod";
import { User } from "../models/User.js";
import { ApiError } from "../middleware/auth.js";
import { signToken, publicUser } from "../utils/token.js";
import {
  emailField,
  nameField,
  parseBody,
  passwordField,
} from "../utils/validators.js";

const registerSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
  city: z.string().trim().max(60).optional().default(""),
});

const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Introduce tu contraseña"),
});

export async function register(req, res) {
  const { data, errors } = parseBody(registerSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del formulario", errors);

  const existing = await User.findOne({ email: data.email });
  if (existing) {
    throw new ApiError(409, "Ya existe una cuenta con este correo", {
      email: "Este correo ya está registrado",
    });
  }

  const user = await User.create({
    name: data.name,
    email: data.email,
    passwordHash: await User.hashPassword(data.password),
    role: "user",
    city: data.city,
  });

  res.status(201).json({
    message: "Cuenta creada correctamente",
    token: signToken(user),
    user: publicUser(user),
  });
}

export async function login(req, res) {
  const { data, errors } = parseBody(loginSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del formulario", errors);

  const user = await User.findOne({ email: data.email }).select("+passwordHash");
  if (!user || !(await user.comparePassword(data.password))) {
    throw new ApiError(401, "Correo o contraseña incorrectos");
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  res.json({
    message: "Sesión iniciada correctamente",
    token: signToken(user),
    user: publicUser(user),
  });
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

const profileSchema = z.object({
  name: nameField.optional(),
  phone: z.string().trim().max(30).optional(),
  city: z.string().trim().max(60).optional(),
});

export async function updateProfile(req, res) {
  const { data, errors } = parseBody(profileSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del formulario", errors);

  Object.assign(req.user, data);
  await req.user.save();
  res.json({ message: "Perfil actualizado", user: publicUser(req.user) });
}

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Introduce tu contraseña actual"),
  newPassword: passwordField,
});

export async function changePassword(req, res) {
  const { data, errors } = parseBody(passwordSchema, req.body);
  if (errors) throw new ApiError(422, "Revisa los datos del formulario", errors);

  const user = await User.findById(req.user._id).select("+passwordHash");
  const valid = await user.comparePassword(data.currentPassword);
  if (!valid) {
    throw new ApiError(401, "La contraseña actual no es correcta", {
      currentPassword: "La contraseña actual no es correcta",
    });
  }

  user.passwordHash = await User.hashPassword(data.newPassword);
  await user.save({ validateBeforeSave: false });
  res.json({ message: "Contraseña actualizada correctamente" });
}
