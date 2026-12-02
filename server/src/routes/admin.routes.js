import { Router } from "express";
import * as admin from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("admin"));
router.get("/stats", admin.getStats);
router.get("/users", admin.listUsers);
router.post("/users", admin.createUser);
router.patch("/users/:id/role", admin.updateUserRole);
router.delete("/users/:id", admin.deleteUser);

export default router;
