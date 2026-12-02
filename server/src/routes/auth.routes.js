import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as auth from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    message: "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
  },
});

router.post("/register", authLimiter, auth.register);
router.post("/login", authLimiter, auth.login);
router.get("/me", requireAuth, auth.me);
router.patch("/profile", requireAuth, auth.updateProfile);
router.patch("/password", requireAuth, auth.changePassword);

export default router;
