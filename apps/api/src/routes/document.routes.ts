import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";
import { uploadPdf } from "../middleware/upload.middleware.js";
import { uploadErrorHandler } from "../middleware/upload-error.middleware.js";

import {
  uploadDocument,
  listDocuments,
  getDocument,
  removeDocument,
  updateDocument,
} from "../controllers/document.controller.js";

const router = Router();

router.use(authenticate);

router.post("/", uploadPdf, uploadErrorHandler, uploadDocument);

router.get("/", listDocuments);

router.get("/:documentId", getDocument);

router.put("/:documentId", uploadPdf, uploadErrorHandler, updateDocument);

router.delete("/:documentId", removeDocument);

export default router;
