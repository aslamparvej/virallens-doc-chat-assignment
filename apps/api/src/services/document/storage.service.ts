
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

import { STORAGE_ROOT } from "../../config/storage.js";

export const saveFile = async (
  tempPath: string,
  userId: string,
  documentId: string,
  version: number
): Promise<string> => {
  const directory = path.join(
    STORAGE_ROOT,
    userId,
    documentId
  );

  await fs.mkdir(directory, { recursive: true });

  const storageKey = path.posix.join(
    userId,
    documentId,
    `v${version}.pdf`
  );

  const destination = path.join(
    STORAGE_ROOT,
    userId,
    documentId,
    `v${version}.pdf`
  );

  await fs.rename(tempPath, destination);

  return storageKey;
};

export const getFilePath = (storageKey: string): string => {
  const resolved = path.resolve(STORAGE_ROOT, storageKey);

  if (
    resolved !== STORAGE_ROOT &&
    !resolved.startsWith(STORAGE_ROOT + path.sep)
  ) {
    throw new Error("Invalid storage key");
  }

  return resolved;
};

export const deleteFile = async (
  storageKey: string
): Promise<void> => {
  await fs.rm(getFilePath(storageKey), { force: true });
};

export const deleteDocumentFiles = async (
  userId: string,
  documentId: string
): Promise<void> => {
  const directory = path.join(
    STORAGE_ROOT,
    userId,
    documentId
  );

  await fs.rm(directory, {
    recursive: true,
    force: true,
  });
};

export const calculateChecksum = async (
  filePath: string
): Promise<string> => {
  const file = await fs.readFile(filePath);

  return crypto
    .createHash("sha256")
    .update(file)
    .digest("hex");
};
