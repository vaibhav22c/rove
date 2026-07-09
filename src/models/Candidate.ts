import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { CandidateStatus } from "@/lib/constants";

export interface ICandidate extends Document {
  name: string;
  email: string;
  jobId: Types.ObjectId;
  status: CandidateStatus;
  resumeUrl: string;
  resumeFileName: string;
  phone?: string;
  location?: string;
  currentRole?: string;
  noticePeriod?: string;
  salaryExpectation?: string;
  linkedin?: string;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CandidateSchema = new Schema<ICandidate>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    status: {
      type: String,
      enum: [
        "Applied",
        "Form Submitted",
        "Interview Scheduled",
        "Offer Sent",
        "Hired",
        "Rejected",
      ],
      default: "Applied",
    },
    resumeUrl: { type: String, required: true },
    resumeFileName: { type: String, required: true },
    phone: String,
    location: String,
    currentRole: String,
    noticePeriod: String,
    salaryExpectation: String,
    linkedin: String,
    rejectionReason: String,
  },
  { timestamps: true }
);

CandidateSchema.index({ jobId: 1 });
CandidateSchema.index({ status: 1 });
CandidateSchema.index({ name: "text", email: "text" });

export const Candidate: Model<ICandidate> =
  mongoose.models.Candidate || mongoose.model<ICandidate>("Candidate", CandidateSchema);
