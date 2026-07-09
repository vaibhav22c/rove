import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IMagicLinkToken extends Document {
  candidateId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
  createdAt: Date;
}

const MagicLinkTokenSchema = new Schema<IMagicLinkToken>(
  {
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

MagicLinkTokenSchema.index({ tokenHash: 1 });

export const MagicLinkToken: Model<IMagicLinkToken> =
  mongoose.models.MagicLinkToken ||
  mongoose.model<IMagicLinkToken>("MagicLinkToken", MagicLinkTokenSchema);
