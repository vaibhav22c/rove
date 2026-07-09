export const CANDIDATE_STATUSES = [
  "Applied",
  "Form Submitted",
  "Interview Scheduled",
  "Offer Sent",
  "Hired",
  "Rejected",
] as const;

export type CandidateStatus = (typeof CANDIDATE_STATUSES)[number];

export const STATUS_COLORS: Record<CandidateStatus, string> = {
  Applied: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  "Form Submitted": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  "Interview Scheduled": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "Offer Sent": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  Hired: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  Rejected: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export const VALID_TRANSITIONS: Record<CandidateStatus, CandidateStatus[]> = {
  Applied: ["Form Submitted", "Rejected"],
  "Form Submitted": ["Interview Scheduled", "Rejected"],
  "Interview Scheduled": ["Offer Sent", "Rejected"],
  "Offer Sent": ["Hired", "Rejected"],
  Hired: [],
  Rejected: [],
};

export const INTERVIEW_TYPES = ["Screening", "Technical"] as const;
export type InterviewType = (typeof INTERVIEW_TYPES)[number];

export const INTERVIEW_STATUSES = ["Scheduled", "Completed"] as const;
export type InterviewStatus = (typeof INTERVIEW_STATUSES)[number];

export const RECOMMENDATIONS = ["hire", "no-hire", "maybe"] as const;
export type Recommendation = (typeof RECOMMENDATIONS)[number];

export const JOB_STATUSES = ["Open", "Closed"] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

export const TIMELINE_EVENT_TYPES = [
  "applied",
  "form_submitted",
  "interview_scheduled",
  "interview_completed",
  "feedback_recorded",
  "offer_generated",
  "hired",
  "rejected",
] as const;
export type TimelineEventType = (typeof TIMELINE_EVENT_TYPES)[number];
