import { Request, Response } from "express";

import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

import {
  processNewDocument,
  getUserDocuments,
  getUserDocument,
  deleteUserDocument,
} from "../services/document/document.service.js";

import { replaceDocument } from "../services/document/version.service.js";
import { getStringParam } from "../utils/params.js";

export const uploadDocument = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?.id) {
      throw new ApiError(401, "Authentication required");
    }

    if (!req.file) {
      throw new ApiError(400, "Please upload a PDF file");
    }

    const result = await processNewDocument({
      userId: req.user.id,
      filePath: req.file.path,
      originalName: req.file.originalname,
      size: req.file.size,
    });

    res.status(201).json({
      success: true,
      message: "Document uploaded and processed successfully",
      data: { document: result },
    });
  }
);

export const listDocuments = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user!.id;

    const documents = await getUserDocuments(
      userId,
      typeof req.query.search === "string"
        ? req.query.search
        : undefined
    );

    res.status(200).json({
      success: true,
      data: { documents },
    });
  }
);

export const getDocument = asyncHandler(
  async (req: Request, res: Response) => {
    const documentId = getStringParam(req.params.documentId);
    const document = await getUserDocument(
      req.user!.id,
      documentId
    );

    res.status(200).json({
      success: true,
      data: { document },
    });
  }
);

export const removeDocument = asyncHandler(
  async (req: Request, res: Response) => {
    const documentId = getStringParam(req.params.documentId);
    await deleteUserDocument(
      req.user!.id,
      documentId
    );

    res.status(200).json({
      success: true,
      message: "Document deleted successfully",
    });
  }
);

export const updateDocument = asyncHandler(
  async (req: Request, res: Response) => {
    const documentId = getStringParam(req.params.documentId);
    if (!req.file) {
      throw new ApiError(400, "Please upload a replacement PDF");
    }

    const document = await replaceDocument({
      userId: req.user!.id,
      documentId,
      filePath: req.file.path,
      originalName: req.file.originalname,
      size: req.file.size,
    });

    res.status(200).json({
      success: true,
      message: "Document replaced successfully",
      data: { document },
    });
  }
);
