import { Request, Response, NextFunction } from "express";
import fs from "fs/promises";
import multer from "multer";

export const uploadErrorHandler = async (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.file?.path) {
    await fs.rm(req.file.path, { force: true });
  }

  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "PDF must be smaller than 20 MB"
        : "Invalid file upload";

    res.status(400).json({
      success: false,
      message,
    });

    return;
  }

  if (error.message === "Only PDF files are allowed") {
    res.status(400).json({
      success: false,
      message: error.message,
    });

    return;
  }

  next(error);
};