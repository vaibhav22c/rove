import mongoose, { Schema, Document as MongoDocument, Model, Types } from "mongoose";

export interface IDocument extends MongoDocument {
  candidateId: Types.ObjectId;
  type: "Offer" | "NDA";
  blobUrl: string;
  formSnapshot: {
    roleTitle: string;
    currency: string;
    salary: string;
    startDate: string;
    manager: string;
    location: string;
  };
  createdAt: Date;
}

const DocumentSchema = new Schema<IDocument>(
  {
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    type: { type: String, enum: ["Offer", "NDA"], required: true },
    blobUrl: { type: String, required: true },
    formSnapshot: {
      roleTitle: { type: String, required: true },
      currency: { type: String, required: true },
      salary: { type: String, required: true },
      startDate: { type: String, required: true },
      manager: { type: String, required: true },
      location: { type: String, required: true },
    },
  },
  { timestamps: true }
);

DocumentSchema.index({ candidateId: 1 });

export const DocumentModel: Model<IDocument> =
  mongoose.models.Document || mongoose.model<IDocument>("Document", DocumentSchema);
