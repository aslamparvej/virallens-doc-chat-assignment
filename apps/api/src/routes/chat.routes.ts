import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { askDocumentQuestion } from "../controllers/chat.controller.js";

const router = Router();

router.use(authenticate);

router.post("/ask", askDocumentQuestion);

export default router;
