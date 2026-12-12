
import { Request, Response } from "express";
import { askDocumentSchema } from "../validators/chat.validator.js";
import { askDocument } from "../services/chat/chat.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

export const askDocumentQuestion = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = askDocumentSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(400, "Invalid chat request");
    }

    if (!req.user?.id) {
      throw new ApiError(401, "Authentication required");
    }

    const { documentId, question } = parsed.data;

    const result = await askDocument(
      req.user.id,
      documentId,
      question,
    );

    res.status(200).json({
      success: true,
      message: "Answer generated successfully",
      data: result,
    });
  },
);
