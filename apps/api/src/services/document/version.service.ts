
import fs from "fs/promises";
import mongoose from "mongoose";

import DocumentModel from "../../models/document.model.js";
import DocumentPage from "../../models/document-page.model.js";
import { ApiError } from "../../utils/ApiError.js";

import {
  saveFile,
  deleteFile,
  calculateChecksum,
} from "./storage.service.js";

import { extractPdf } from "./pdf-extractor.service.js";

interface ReplaceDocumentInput {
  userId: string;
  documentId: string;
  filePath: string;
  originalName: string;
  size: number;
}

export const replaceDocument = async ({
  userId,
  documentId,
  filePath,
  originalName,
  size,
}: ReplaceDocumentInput) => {
  let newStorageKey: string | undefined;

  const pendingVersion = new mongoose.Types.ObjectId();

  try {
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

    if (document.status === "processing") {
      throw new ApiError(409, "Document is already processing");
    }

    const checksum = await calculateChecksum(filePath);

    const duplicate = await DocumentModel.findOne({
      userId,
      "versions.checksum": checksum,
      _id: { $ne: documentId },
    });

    if (duplicate) {
      throw new ApiError(
        409,
        "This PDF already exists in your library"
      );
    }

    const nextVersion = document.currentVersion + 1;

    newStorageKey = await saveFile(
      filePath,
      userId,
      documentId,
      nextVersion
    );

    const fullPath = (
      await import("./storage.service.js")
    ).getFilePath(newStorageKey);

    const extracted = await extractPdf(fullPath);

    const nonEmptyPages = extracted.pages.filter(
      (page) => page.content.trim().length > 0
    );

    if (nonEmptyPages.length === 0) {
      throw new ApiError(
        422,
        "No selectable text found in the replacement PDF"
      );
    }

    await DocumentPage.insertMany(
      nonEmptyPages.map((page) => ({
        userId,
        documentId: document._id,
        version: nextVersion,
        pageNumber: page.pageNumber,
        content: page.content,
      }))
    );

    const oldVersion = document.currentVersion;

    // Compare-and-set prevents switching if another update
    // has changed the active version concurrently.
    const updated = await DocumentModel.updateOne(
      {
        _id: documentId,
        userId,
        currentVersion: oldVersion,
        status: { $ne: "processing" },
      },
      {
        $set: {
          currentVersion: nextVersion,
          status: "completed",
          title: originalName,
          errorMessage: null,
        },
        $push: {
          versions: {
            version: nextVersion,
            storageKey: newStorageKey,
            originalName,
            mimeType: "application/pdf",
            size,
            checksum,
            pageCount: extracted.pageCount,
            uploadedAt: new Date(),
          },
        },
      }
    );

    if (updated.modifiedCount !== 1) {
      throw new ApiError(
        409,
        "Document changed during replacement. Please retry."
      );
    }

    // Remove old extracted content only after successful switch.
    await DocumentPage.deleteMany({
      documentId,
      userId,
      version: oldVersion,
    });

    const oldVersionInfo = document.versions.find(
      (version) => version.version === oldVersion
    );

    if (oldVersionInfo) {
      await deleteFile(oldVersionInfo.storageKey);
    }

    return {
      id: documentId,
      title: originalName,
      currentVersion: nextVersion,
      status: "completed",
      pageCount: extracted.pageCount,
    };
  } catch (error) {
    await DocumentPage.deleteMany({
      _id: { $exists: false },
    }).catch(() => undefined);

    if (newStorageKey) {
      await deleteFile(newStorageKey).catch(console.error);
    }

    throw error;
  } finally {
    await fs.rm(filePath, { force: true });
  }
};
