"use server";

import crypto from "crypto";
import { connectDB } from "@/lib/db";
import { Candidate } from "@/models/Candidate";
import { Job } from "@/models/Job";
import { MagicLinkToken } from "@/models/MagicLinkToken";
import { TimelineEvent } from "@/models/TimelineEvent";
import { DocumentModel } from "@/models/Document";
import { Interview } from "@/models/Interview";
import { addCandidateSchema, candidateApplicationSchema, rejectCandidateSchema } from "@/lib/validations";
import { VALID_TRANSITIONS } from "@/lib/constants";
import type { CandidateStatus } from "@/lib/constants";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function addCandidate(formData: {
  name: string;
  email: string;
  jobId: string;
  resumeUrl: string;
  resumeFileName: string;
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const validated = addCandidateSchema.parse(formData);
  await connectDB();

  const job = await Job.findById(validated.jobId);
  if (!job) throw new Error("Job not found");
  if (job.status === "Closed") throw new Error("Cannot add candidates to a closed job");

  const candidate = await Candidate.create({
    name: validated.name,
    email: validated.email,
    jobId: validated.jobId,
    resumeUrl: formData.resumeUrl,
    resumeFileName: formData.resumeFileName,
    status: "Applied",
  });

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);

  await MagicLinkToken.create({
    candidateId: candidate._id,
    tokenHash,
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  });

  await TimelineEvent.create({
    candidateId: candidate._id,
    type: "applied",
    payload: { jobTitle: job.title, addedBy: session.user?.name },
  });

  revalidatePath("/dashboard");
  revalidatePath("/jobs");

  const magicLink = `${process.env.AUTH_URL || "http://localhost:3000"}/apply/${rawToken}`;
  return { candidateId: candidate._id.toString(), magicLink };
}

export async function getCandidates(filters?: {
  status?: string;
  search?: string;
}) {
  await connectDB();

  const query: Record<string, unknown> = {};
  if (filters?.status && filters.status !== "all") {
    query.status = filters.status;
  }
  if (filters?.search) {
    query.$or = [
      { name: { $regex: filters.search, $options: "i" } },
      { email: { $regex: filters.search, $options: "i" } },
    ];
  }

  const candidates = await Candidate.find(query)
    .populate("jobId", "title")
    .sort({ updatedAt: -1 })
    .lean();

  return candidates.map((c) => ({
    id: c._id.toString(),
    name: c.name,
    email: c.email,
    status: c.status,
    jobTitle: (c.jobId as unknown as { title: string })?.title || "Unknown",
    jobId: ((c.jobId as unknown as { _id: { toString(): string } })?._id || c.jobId).toString(),
    updatedAt: c.updatedAt.toISOString(),
    createdAt: c.createdAt.toISOString(),
  }));
}

export async function getCandidate(id: string) {
  await connectDB();

  const candidate = await Candidate.findById(id).populate("jobId", "title").lean();
  if (!candidate) return null;

  const timeline = await TimelineEvent.find({ candidateId: candidate._id })
    .sort({ createdAt: -1 })
    .lean();

  const interviews = await Interview.find({ candidateId: candidate._id })
    .sort({ date: -1 })
    .lean();

  const documents = await DocumentModel.find({ candidateId: candidate._id })
    .sort({ createdAt: -1 })
    .lean();

  const magicToken = await MagicLinkToken.findOne({ candidateId: candidate._id }).lean();

  return {
    id: candidate._id.toString(),
    name: candidate.name,
    email: candidate.email,
    phone: candidate.phone || "",
    location: candidate.location || "",
    currentRole: candidate.currentRole || "",
    noticePeriod: candidate.noticePeriod || "",
    salaryExpectation: candidate.salaryExpectation || "",
    linkedin: candidate.linkedin || "",
    status: candidate.status,
    resumeUrl: candidate.resumeUrl,
    resumeFileName: candidate.resumeFileName,
    jobTitle: (candidate.jobId as unknown as { title: string })?.title || "Unknown",
    jobId: ((candidate.jobId as unknown as { _id: { toString(): string } })?._id || candidate.jobId).toString(),
    rejectionReason: candidate.rejectionReason || "",
    createdAt: candidate.createdAt.toISOString(),
    updatedAt: candidate.updatedAt.toISOString(),
    magicLinkUsed: magicToken?.usedAt != null,
    magicLinkExpired: magicToken ? new Date() > magicToken.expiresAt : true,
    timeline: timeline.map((t) => ({
      id: t._id.toString(),
      type: t.type,
      payload: t.payload,
      createdAt: t.createdAt.toISOString(),
    })),
    interviews: interviews.map((i) => ({
      id: i._id.toString(),
      date: i.date.toISOString(),
      type: i.type,
      interviewer: i.interviewer,
      notes: i.notes,
      status: i.status,
      feedback: i.feedback || null,
      createdAt: i.createdAt.toISOString(),
    })),
    documents: documents.map((d) => ({
      id: d._id.toString(),
      type: d.type,
      blobUrl: d.blobUrl,
      formSnapshot: d.formSnapshot,
      createdAt: d.createdAt.toISOString(),
    })),
  };
}

export async function submitCandidateApplication(
  token: string,
  formData: {
    phone: string;
    location: string;
    currentRole: string;
    noticePeriod: string;
    salaryExpectation: string;
    linkedin: string;
  }
) {
  const validated = candidateApplicationSchema.parse(formData);
  await connectDB();

  const tokenHash = hashToken(token);
  const magicLink = await MagicLinkToken.findOne({ tokenHash });

  if (!magicLink) throw new Error("Invalid link");
  if (magicLink.usedAt) throw new Error("This link has already been used");
  if (new Date() > magicLink.expiresAt) throw new Error("This link has expired");

  await Candidate.findByIdAndUpdate(magicLink.candidateId, {
    ...validated,
    status: "Form Submitted",
  });

  magicLink.usedAt = new Date();
  await magicLink.save();

  await TimelineEvent.create({
    candidateId: magicLink.candidateId,
    type: "form_submitted",
    payload: { ...validated },
  });

  return { success: true };
}

export async function validateMagicLink(token: string) {
  await connectDB();
  const tokenHash = hashToken(token);
  const magicLink = await MagicLinkToken.findOne({ tokenHash });

  if (!magicLink) return { valid: false, reason: "invalid" as const };
  if (magicLink.usedAt) return { valid: false, reason: "used" as const };
  if (new Date() > magicLink.expiresAt) return { valid: false, reason: "expired" as const };

  const candidate = await Candidate.findById(magicLink.candidateId).lean();
  return {
    valid: true,
    reason: "valid" as const,
    candidateName: candidate?.name || "",
  };
}

export async function updateCandidateStatus(
  candidateId: string,
  newStatus: CandidateStatus,
  payload?: Record<string, unknown>
) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await connectDB();
  const candidate = await Candidate.findById(candidateId);
  if (!candidate) throw new Error("Candidate not found");

  const allowed = VALID_TRANSITIONS[candidate.status as CandidateStatus];
  if (!allowed.includes(newStatus)) {
    throw new Error(`Cannot transition from ${candidate.status} to ${newStatus}`);
  }

  if (newStatus === "Hired") {
    const offerDoc = await DocumentModel.findOne({ candidateId, type: "Offer" });
    if (!offerDoc) throw new Error("Cannot hire without a generated offer letter");
  }

  if (newStatus === "Rejected") {
    const reason = payload?.reason as string;
    if (!reason) throw new Error("Rejection reason is required");
    candidate.rejectionReason = reason;
  }

  candidate.status = newStatus;
  await candidate.save();

  const eventTypeMap: Record<string, "hired" | "rejected"> = {
    Hired: "hired",
    Rejected: "rejected",
  };

  const eventType = eventTypeMap[newStatus];
  if (eventType) {
    await TimelineEvent.create({
      candidateId,
      type: eventType,
      payload: { ...payload, updatedBy: session.user?.name },
    });
  }

  revalidatePath(`/candidates/${candidateId}`);
  revalidatePath("/dashboard");

  return { success: true };
}

export async function rejectCandidate(formData: { candidateId: string; reason: string }) {
  const validated = rejectCandidateSchema.parse(formData);
  return updateCandidateStatus(validated.candidateId, "Rejected", { reason: validated.reason });
}

export async function hireCandidate(candidateId: string) {
  return updateCandidateStatus(candidateId, "Hired", {});
}
