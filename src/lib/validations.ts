import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const createJobSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().min(1, "Description is required"),
  skills: z.array(z.string().min(1)).min(1, "At least one skill is required"),
  status: z.enum(["Open", "Closed"]),
});

export const addCandidateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().email("Invalid email address"),
  jobId: z.string().min(1, "Job is required"),
});

export const candidateApplicationSchema = z.object({
  phone: z.string().min(1, "Phone number is required"),
  location: z.string().min(1, "Current location is required"),
  currentRole: z.string().min(1, "Current role is required"),
  noticePeriod: z.string().min(1, "Notice period is required"),
  salaryExpectation: z.string().min(1, "Salary expectation is required"),
  linkedin: z.string().url("Must be a valid URL").or(z.literal("")),
});

export const scheduleInterviewSchema = z.object({
  candidateId: z.string().min(1),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  type: z.enum(["Screening", "Technical"]),
  interviewer: z.string().min(1, "Interviewer name is required"),
  notes: z.string().optional(),
});

export const interviewFeedbackSchema = z.object({
  interviewId: z.string().min(1),
  recommendation: z.enum(["hire", "no-hire", "maybe"]),
  note: z.string().min(1, "Feedback note is required"),
});

export const generateOfferSchema = z.object({
  candidateId: z.string().min(1),
  roleTitle: z.string().min(1, "Role title is required"),
  currency: z.string().min(1, "Currency is required"),
  salary: z.string().min(1, "Salary is required"),
  startDate: z.string().min(1, "Start date is required"),
  manager: z.string().min(1, "Manager name is required"),
  location: z.string().min(1, "Location is required"),
});

export const rejectCandidateSchema = z.object({
  candidateId: z.string().min(1),
  reason: z.string().min(1, "Rejection reason is required"),
});
