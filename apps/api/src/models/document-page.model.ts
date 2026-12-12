import mongoose, { Schema, Document as MongoDocument } from "mongoose";

export interface IDocumentPage extends MongoDocument {
  userId: mongoose.Types.ObjectId;
  documentId: mongoose.Types.ObjectId;
  version: number;
  pageNumber: number;
  content: string;
}

const documentPageSchema = new Schema<IDocumentPage>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    documentId: {
      type: Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },

    version: {
      type: Number,
      required: true,
    },

    pageNumber: {
      type: Number,
      required: true,
    },

    content: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

documentPageSchema.index(
  { documentId: 1, version: 1, pageNumber: 1 },
  { unique: true },
);

documentPageSchema.index({
  userId: 1,
  documentId: 1,
  version: 1,
});

const DocumentPage = mongoose.model<IDocumentPage>(
  "DocumentPage",
  documentPageSchema,
);

export default DocumentPage;
