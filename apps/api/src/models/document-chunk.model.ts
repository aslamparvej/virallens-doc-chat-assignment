import mongoose, { Schema, Document as MongoDocument } from "mongoose";

export interface IDocumentChunk extends MongoDocument {
  userId: mongoose.Types.ObjectId;
  documentId: mongoose.Types.ObjectId;
  version: number;
  chunkIndex: number;
  text: string;
  pageStart: number;
  pageEnd: number;
  embedding: number[];
  embeddingModel: string;
}

const documentChunkSchema = new Schema<IDocumentChunk>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    documentId: {
      type: Schema.Types.ObjectId,
      ref: "Document",
      required: true,
      index: true,
    },
    version: {
      type: Number,
      required: true,
    },
    chunkIndex: {
      type: Number,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    pageStart: {
      type: Number,
      required: true,
    },
    pageEnd: {
      type: Number,
      required: true,
    },
    embedding: {
      type: [Number],
      required: true,
      select: false,
    },
    embeddingModel: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

documentChunkSchema.index(
  { documentId: 1, version: 1, chunkIndex: 1 },
  { unique: true },
);

documentChunkSchema.index({
  userId: 1,
  documentId: 1,
  version: 1,
});

const DocumentChunk =
  mongoose.models.DocumentChunk ||
  mongoose.model<IDocumentChunk>("DocumentChunk", documentChunkSchema);

export default DocumentChunk;