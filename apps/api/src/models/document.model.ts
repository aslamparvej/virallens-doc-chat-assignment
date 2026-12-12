import mongoose, { Schema, Document as MongoDocument } from "mongoose";

export type DocumentStatus = "pending" | "processing" | "completed" | "failed";

export interface IDocumentVersion {
  version: number;
  storageKey: string;
  originalName: string;
  mimeType: string;
  size: number;
  checksum: string;
  pageCount: number;
  uploadedAt: Date;
}

export interface IDocument extends MongoDocument {
  userId: mongoose.Types.ObjectId;
  title: string;
  status: DocumentStatus;
  currentVersion: number;
  versions: IDocumentVersion[];
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const versionSchema = new Schema<IDocumentVersion>(
  {
    version: { type: Number, required: true },
    storageKey: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    checksum: { type: String, required: true },
    pageCount: { type: Number, default: 0 },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const documentSchema = new Schema<IDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },

    currentVersion: {
      type: Number,
      default: 1,
    },

    versions: {
      type: [versionSchema],
      required: true,
    },

    errorMessage: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

documentSchema.index({ userId: 1, updatedAt: -1 });

const DocumentModel = mongoose.model<IDocument>("Document", documentSchema);
export default DocumentModel;