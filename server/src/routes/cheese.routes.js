import { Router } from "express";
import * as cheeses from "../controllers/cheese.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", cheeses.listCheeses);
router.get("/:id", cheeses.getCheese);

router.post("/", requireAuth, requireRole("admin"), cheeses.createCheese);
router.put("/:id", requireAuth, requireRole("admin"), cheeses.updateCheese);
router.delete("/:id", requireAuth, requireRole("admin"), cheeses.deleteCheese);

export default router;
