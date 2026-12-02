import { Router } from "express";
import * as orders from "../controllers/order.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);
router.get("/", orders.listOrders);
router.post("/", orders.createOrder);
router.patch("/:id/status", requireRole("admin"), orders.updateOrderStatus);
router.patch("/:id/cancel", orders.cancelOrder);

export default router;
