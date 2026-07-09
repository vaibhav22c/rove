"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  UserPlus,
  FileCheck,
  Calendar,
  MessageSquare,
  FileText,
  CheckCircle2,
  XCircle,
  Activity,
} from "lucide-react";

interface TimelineItem {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

const iconMap: Record<string, typeof UserPlus> = {
  applied: UserPlus,
  form_submitted: FileCheck,
  interview_scheduled: Calendar,
  interview_completed: Calendar,
  feedback_recorded: MessageSquare,
  offer_generated: FileText,
  hired: CheckCircle2,
  rejected: XCircle,
};

const colorMap: Record<string, string> = {
  applied: "text-blue-500 bg-blue-50 dark:bg-blue-900/30",
  form_submitted: "text-purple-500 bg-purple-50 dark:bg-purple-900/30",
  interview_scheduled: "text-amber-500 bg-amber-50 dark:bg-amber-900/30",
  interview_completed: "text-amber-500 bg-amber-50 dark:bg-amber-900/30",
  feedback_recorded: "text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30",
  offer_generated: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30",
  hired: "text-green-500 bg-green-50 dark:bg-green-900/30",
  rejected: "text-red-500 bg-red-50 dark:bg-red-900/30",
};

const labelMap: Record<string, string> = {
  applied: "Candidate Applied",
  form_submitted: "Application Form Submitted",
  interview_scheduled: "Interview Scheduled",
  interview_completed: "Interview Completed",
  feedback_recorded: "Interview Feedback Recorded",
  offer_generated: "Offer Documents Generated",
  hired: "Candidate Hired",
  rejected: "Candidate Rejected",
};

function getPayloadDescription(type: string, payload: Record<string, unknown>): string {
  switch (type) {
    case "applied":
      return `Added by ${payload.addedBy || "HR"} for ${payload.jobTitle || "a position"}`;
    case "form_submitted":
      return `Candidate completed their application form`;
    case "interview_scheduled":
      return `${payload.type} interview with ${payload.interviewer} scheduled`;
    case "feedback_recorded":
      return `${payload.interviewer}: ${payload.recommendation} — "${payload.note}"`;
    case "offer_generated":
      return `${payload.roleTitle} at ${payload.currency} ${payload.salary}, starting ${payload.startDate}`;
    case "hired":
      return `Hired by ${payload.updatedBy || "HR"}`;
    case "rejected":
      return `Rejected — ${payload.reason || "No reason provided"}`;
    default:
      return "";
  }
}

export function CandidateTimeline({ timeline }: { timeline: TimelineItem[] }) {
  if (timeline.length === 0) {
    return (
      <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
        <CardHeader className="pb-3 border-b border-border/60">
          <CardTitle className="text-sm font-bold tracking-tight text-foreground">Timeline</CardTitle>
        </CardHeader>
        <CardContent className="pt-8 pb-8">
          <p className="text-xs text-muted-foreground text-center py-6">No status updates or events logged yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
      <CardHeader className="pb-4 border-b border-border/60">
        <CardTitle className="text-sm font-bold tracking-tight text-foreground">Activity Log & Timeline</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="relative space-y-0">
          {timeline.map((event, index) => {
            const Icon = iconMap[event.type] || Activity;
            const color = colorMap[event.type] || "text-gray-500 bg-gray-50 dark:bg-gray-900/30";
            const label = labelMap[event.type] || event.type;
            const description = getPayloadDescription(event.type, event.payload);

            return (
              <div key={event.id} className="flex gap-4 pb-6 last:pb-2">
                <div className="relative flex flex-col items-center">
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/10 shadow-sm ${color}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-px flex-1 bg-border/60 mt-1" />
                  )}
                </div>
                <div className="pt-0.5 pb-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-snug">{label}</p>
                  {description && (
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed bg-muted/30 border border-border/40 rounded-lg p-2.5 max-w-xl break-words">
                      {description}
                    </p>
                  )}
                  <p className="text-[10px] text-muted-foreground/80 mt-1.5 font-medium">
                    {format(new Date(event.createdAt), "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
