import mongoose, { Schema, Document as MongoDocument } from "mongoose";

export interface IMessageCitation {
  sourceId: string;
  documentTitle: string;
  pageStart: number;
  pageEnd: number;
  excerpt: string;
  chunkId: mongoose.Types.ObjectId;
}

export interface IChatMessage extends MongoDocument {
  userId: mongoose.Types.ObjectId;
  conversationId: mongoose.Types.ObjectId;
  role: "user" | "assistant";
  content: string;
  citations: IMessageCitation[];
}

const citationSchema = new Schema<IMessageCitation>(
  {
    sourceId: { type: String, required: true },
    documentTitle: { type: String, required: true },
    pageStart: { type: Number, required: true },
    pageEnd: { type: Number, required: true },
    excerpt: { type: String, required: true },
    chunkId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  { _id: false },
);

const chatMessageSchema = new Schema<IChatMessage>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    citations: {
      type: [citationSchema],
      default: [],
    },
  },
  { timestamps: true },
);

chatMessageSchema.index({
  conversationId: 1,
  createdAt: 1,
});

const ChatMessage =
  mongoose.models.ChatMessage ||
  mongoose.model<IChatMessage>("ChatMessage", chatMessageSchema);

export default ChatMessage;
