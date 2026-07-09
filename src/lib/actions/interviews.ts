"use server";

import { connectDB } from "@/lib/db";
import { Interview } from "@/models/Interview";
import { Candidate } from "@/models/Candidate";
import { TimelineEvent } from "@/models/TimelineEvent";
import { scheduleInterviewSchema, interviewFeedbackSchema } from "@/lib/validations";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function scheduleInterview(formData: {
  candidateId: string;
  date: string;
  time: string;
  type: "Screening" | "Technical";
  interviewer: string;
  notes?: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const validated = scheduleInterviewSchema.parse(formData);
  await connectDB();

  const candidate = await Candidate.findById(validated.candidateId);
  if (!candidate) throw new Error("Candidate not found");

  const dateTime = new Date(`${validated.date}T${validated.time}`);

  const interview = await Interview.create({
    candidateId: validated.candidateId,
    date: dateTime,
    type: validated.type,
    interviewer: validated.interviewer,
    notes: validated.notes || "",
    status: "Scheduled",
  });

  if (candidate.status === "Form Submitted") {
    candidate.status = "Interview Scheduled";
    await candidate.save();
  }

  await TimelineEvent.create({
    candidateId: validated.candidateId,
    type: "interview_scheduled",
    payload: {
      interviewId: interview._id.toString(),
      date: dateTime.toISOString(),
      type: validated.type,
      interviewer: validated.interviewer,
      scheduledBy: session.user?.name,
    },
  });

  revalidatePath(`/candidates/${validated.candidateId}`);
  revalidatePath("/interviews");
  revalidatePath("/dashboard");

  return { id: interview._id.toString() };
}

export async function completeInterview(formData: {
  interviewId: string;
  recommendation: "hire" | "no-hire" | "maybe";
  note: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const validated = interviewFeedbackSchema.parse(formData);
  await connectDB();

  const interview = await Interview.findById(validated.interviewId);
  if (!interview) throw new Error("Interview not found");

  interview.status = "Completed";
  interview.feedback = {
    recommendation: validated.recommendation,
    note: validated.note,
  };
  await interview.save();

  await TimelineEvent.create({
    candidateId: interview.candidateId,
    type: "feedback_recorded",
    payload: {
      interviewId: interview._id.toString(),
      type: interview.type,
      interviewer: interview.interviewer,
      recommendation: validated.recommendation,
      note: validated.note,
      recordedBy: session.user?.name,
    },
  });

  revalidatePath(`/candidates/${interview.candidateId.toString()}`);
  revalidatePath("/interviews");

  return { success: true };
}

export async function getInterviews() {
  await connectDB();

  const interviews = await Interview.find()
    .populate("candidateId", "name email status")
    .sort({ date: 1 })
    .lean();

  return interviews.map((i) => {
    const candidate = i.candidateId as unknown as {
      _id: { toString(): string };
      name: string;
      email: string;
      status: string;
    };
    return {
      id: i._id.toString(),
      candidateId: candidate?._id?.toString() || "",
      candidateName: candidate?.name || "Unknown",
      candidateEmail: candidate?.email || "",
      candidateStatus: candidate?.status || "",
      date: i.date.toISOString(),
      type: i.type,
      interviewer: i.interviewer,
      notes: i.notes,
      status: i.status,
      feedback: i.feedback || null,
      createdAt: i.createdAt.toISOString(),
    };
  });
}
