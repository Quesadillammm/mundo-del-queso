import { Router } from "express";
import * as boards from "../controllers/board.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);
router.get("/", boards.listBoards);
router.post("/", boards.createBoard);
router.put("/:id", boards.updateBoard);
router.delete("/:id", boards.deleteBoard);

export default router;
