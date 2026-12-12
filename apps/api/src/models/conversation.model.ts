import mongoose, { Schema, Document as MongoDocument } from "mongoose";

export interface IConversation extends MongoDocument {
  userId: mongoose.Types.ObjectId;
  documentId: mongoose.Types.ObjectId;
  documentVersion: number;
  title: string;
  lastMessageAt: Date;
}

const conversationSchema = new Schema<IConversation>(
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
    documentVersion: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      default: "New conversation",
      maxlength: 120,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

conversationSchema.index({
  userId: 1,
  documentId: 1,
  lastMessageAt: -1,
});

const Conversation =
  mongoose.models.Conversation ||
  mongoose.model<IConversation>("Conversation", conversationSchema);

export default Conversation;