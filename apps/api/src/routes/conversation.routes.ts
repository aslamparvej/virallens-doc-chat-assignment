import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import {
  createConversationController,
  listConversationsController,
  getMessagesController,
  deleteConversationController,
  sendMessageController,
} from "../controllers/conversation.controller.js";

const router = Router();

router.use(authenticate);

router.post("/", createConversationController);
router.get("/", listConversationsController);

router.get("/:conversationId/messages", getMessagesController);
router.post("/:conversationId/messages", sendMessageController);
router.delete("/:conversationId", deleteConversationController);

export default router;