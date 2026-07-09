"use server";

import { connectDB } from "@/lib/db";
import { Job } from "@/models/Job";
import { Candidate } from "@/models/Candidate";
import { createJobSchema } from "@/lib/validations";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createJob(formData: {
  title: string;
  description: string;
  skills: string[];
  status: "Open" | "Closed";
}) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const validated = createJobSchema.parse(formData);
  await connectDB();

  const job = await Job.create(validated);
  revalidatePath("/jobs");
  return { id: job._id.toString() };
}

export async function getJobs() {
  await connectDB();
  const jobs = await Job.find().sort({ createdAt: -1 }).lean();

  const jobIds = jobs.map((j) => j._id);
  const counts = await Candidate.aggregate([
    { $match: { jobId: { $in: jobIds } } },
    { $group: { _id: "$jobId", count: { $sum: 1 } } },
  ]);

  const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

  return jobs.map((j) => ({
    id: j._id.toString(),
    title: j.title,
    description: j.description,
    skills: j.skills,
    status: j.status,
    candidateCount: countMap.get(j._id.toString()) || 0,
    createdAt: j.createdAt.toISOString(),
  }));
}

export async function getJob(id: string) {
  await connectDB();
  const job = await Job.findById(id).lean();
  if (!job) return null;

  const candidateCount = await Candidate.countDocuments({ jobId: job._id });

  return {
    id: job._id.toString(),
    title: job.title,
    description: job.description,
    skills: job.skills,
    status: job.status,
    candidateCount,
    createdAt: job.createdAt.toISOString(),
  };
}

export async function updateJobStatus(id: string, status: "Open" | "Closed") {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await connectDB();
  await Job.findByIdAndUpdate(id, { status });
  revalidatePath("/jobs");
}
