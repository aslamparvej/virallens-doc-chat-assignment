import fs from "fs/promises";
import mongoose from "mongoose";

import DocumentModel from "../../models/document.model.js";
import DocumentPage from "../../models/document-page.model.js";

import {
  saveFile,
  deleteDocumentFiles,
  calculateChecksum,
} from "./storage.service.js";

import { extractPdf } from "./pdf-extractor.service.js";

import { ApiError } from "../../utils/ApiError.js";
import { ingestDocumentVersion } from "../chunk-ingestion.service.js";

interface UploadDocumentInput {
  userId: string;
  filePath: string;
  originalName: string;
  size: number;
}

export const processNewDocument = async ({
  userId,
  filePath,
  originalName,
  size,
}: UploadDocumentInput) => {
  const documentId = new mongoose.Types.ObjectId();

  let storageKey: string | undefined;

  try {
    const checksum = await calculateChecksum(filePath);

    // Prevent identical duplicate uploads for this user.
    const duplicate = await DocumentModel.findOne({
      userId,
      "versions.checksum": checksum,
    });

    if (duplicate) {
      throw new ApiError(409, "This document has already been uploaded");
    }

    storageKey = await saveFile(filePath, userId, documentId.toString(), 1);

    const document = await DocumentModel.create({
      _id: documentId,
      userId,
      title: originalName,
      status: "processing",
      currentVersion: 1,
      versions: [
        {
          version: 1,
          storageKey,
          originalName,
          mimeType: "application/pdf",
          size,
          checksum,
          pageCount: 0,
        },
      ],
    });

    const fullPath = (await import("./storage.service.js")).getFilePath(
      storageKey,
    );

    const extracted = await extractPdf(fullPath);

    const nonEmptyPages = extracted.pages.filter(
      (page) => page.content.length > 0,
    );

    if (nonEmptyPages.length === 0) {
      throw new ApiError(
        422,
        "No selectable text found. This PDF may require OCR.",
      );
    }

    await DocumentPage.insertMany(
      nonEmptyPages.map((page) => ({
        userId,
        documentId: document._id,
        version: 1,
        pageNumber: page.pageNumber,
        content: page.content,
      })),
      { ordered: true },
    );
    await ingestDocumentVersion(userId, document._id.toString(), 1);
    document.status = "completed";

    document.versions[0].pageCount = extracted.pageCount;

    await document.save();

    return {
      id: document._id,
      title: document.title,
      status: document.status,
      pageCount: extracted.pageCount,
      extractedPageCount: nonEmptyPages.length,
      version: 1,
    };
  } catch (error) {
    if (storageKey) {
      await DocumentPage.deleteMany({
        documentId,
        userId,
      });

      await deleteDocumentFiles(userId, documentId.toString());

      await DocumentModel.deleteOne({
        _id: documentId,
        userId,
      });
    }

    throw error;
  } finally {
    await fs.rm(filePath, { force: true });
  }
};

export const getUserDocuments = async (userId: string, search?: string) => {
  const filter: Record<string, unknown> = { userId };

  if (search?.trim()) {
    filter.title = {
      $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  }

  const documents = await DocumentModel.find(filter)
    .select("-versions.storageKey -versions.checksum")
    .sort({ updatedAt: -1 })
    .lean();

  return documents;
};

export const getUserDocument = async (userId: string, documentId: string) => {
  if (!mongoose.Types.ObjectId.isValid(documentId)) {
    throw new ApiError(400, "Invalid document ID");
  }

  const document = await DocumentModel.findOne({
    _id: documentId,
    userId,
  }).select("-versions.storageKey -versions.checksum");

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  return document;
};

export const deleteUserDocument = async (
  userId: string,
  documentId: string,
) => {
  if (!mongoose.Types.ObjectId.isValid(documentId)) {
    throw new ApiError(400, "Invalid document ID");
  }

  const document = await DocumentModel.findOne({
    _id: documentId,
    userId,
  });

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  await DocumentPage.deleteMany({
    documentId: document._id,
    userId,
  });

  // Remove the original files and all previous versions.
  await deleteDocumentFiles(userId, documentId);

  await DocumentModel.deleteOne({
    _id: documentId,
    userId,
  });

  return true;
};
