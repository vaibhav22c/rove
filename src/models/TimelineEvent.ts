import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { TimelineEventType } from "@/lib/constants";

export interface ITimelineEvent extends Document {
  candidateId: Types.ObjectId;
  type: TimelineEventType;
  payload: Record<string, unknown>;
  createdAt: Date;
}

const TimelineEventSchema = new Schema<ITimelineEvent>(
  {
    candidateId: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
    type: {
      type: String,
      enum: [
        "applied",
        "form_submitted",
        "interview_scheduled",
        "interview_completed",
        "feedback_recorded",
        "offer_generated",
        "hired",
        "rejected",
      ],
      required: true,
    },
    payload: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

TimelineEventSchema.index({ candidateId: 1, createdAt: -1 });

export const TimelineEvent: Model<ITimelineEvent> =
  mongoose.models.TimelineEvent ||
  mongoose.model<ITimelineEvent>("TimelineEvent", TimelineEventSchema);
