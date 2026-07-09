import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IInterview extends Document {
  candidateId: Types.ObjectId;
  date: Date;
  type: "Screening" | "Technical";
  interviewer: string;
  notes: string;
  status: "Scheduled" | "Completed";
  feedback?: {
    recommendation: "hire" | "no-hire" | "maybe";
    note: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>(
  {
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    date: { type: Date, required: true },
    type: { type: String, enum: ["Screening", "Technical"], required: true },
    interviewer: { type: String, required: true, trim: true },
    notes: { type: String, default: "" },
    status: { type: String, enum: ["Scheduled", "Completed"], default: "Scheduled" },
    feedback: {
      recommendation: { type: String, enum: ["hire", "no-hire", "maybe"] },
      note: { type: String },
    },
  },
  { timestamps: true }
);

InterviewSchema.index({ candidateId: 1 });
InterviewSchema.index({ date: 1 });

export const Interview: Model<IInterview> =
  mongoose.models.Interview || mongoose.model<IInterview>("Interview", InterviewSchema);
