"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getInterviews } from "@/lib/actions/interviews";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, Inbox } from "lucide-react";
import { format, isPast } from "date-fns";

interface InterviewRow {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  date: string;
  type: string;
  interviewer: string;
  notes: string;
  status: string;
  feedback: { recommendation: string; note: string } | null;
}

export function InterviewsList() {
  const router = useRouter();
  const [interviews, setInterviews] = useState<InterviewRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInterviews().then((data) => {
      setInterviews(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex-1 p-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 rounded-lg bg-muted/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (interviews.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
        <Inbox className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">No interviews scheduled</h3>
        <p className="text-sm text-muted-foreground/70 mt-1">
          Schedule interviews from a candidate&apos;s profile
        </p>
      </div>
    );
  }

  const upcoming = interviews.filter((i) => i.status === "Scheduled");
  const completed = interviews.filter((i) => i.status === "Completed");

  return (
    <div className="space-y-8">
      {upcoming.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Upcoming ({upcoming.length})</h3>
          </div>
          <div className="space-y-3.5">
            {upcoming.map((interview) => (
              <InterviewCard key={interview.id} interview={interview} onClick={() => router.push(`/candidates/${interview.candidateId}`)} />
            ))}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Completed ({completed.length})</h3>
          </div>
          <div className="space-y-3.5">
            {completed.map((interview) => (
              <InterviewCard key={interview.id} interview={interview} onClick={() => router.push(`/candidates/${interview.candidateId}`)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InterviewCard({ interview, onClick }: { interview: InterviewRow; onClick: () => void }) {
  const date = new Date(interview.date);
  const isOverdue = interview.status === "Scheduled" && isPast(date);

  return (
    <Card className="cursor-pointer border border-border/80 bg-card/65 backdrop-blur-sm hover:border-border shadow-sm hover:shadow-md transition-all duration-200 group overflow-hidden" onClick={onClick}>
      <CardContent className="py-4.5 px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{interview.candidateName}</span>
              <Badge variant="outline" className="text-[10px] font-semibold">{interview.type}</Badge>
              <Badge variant={interview.status === "Completed" ? "default" : isOverdue ? "destructive" : "secondary"} className="text-[10px] font-semibold">
                {interview.status}
                {isOverdue && " (overdue)"}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground/75" />
                {format(date, "MMM d, yyyy")}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-muted-foreground/75" />
                {format(date, "h:mm a")}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-muted-foreground/75" />
                {interview.interviewer}
              </span>
            </div>
          </div>
          {interview.feedback && (
            <Badge variant={
              interview.feedback.recommendation === "hire" ? "default" :
              interview.feedback.recommendation === "no-hire" ? "destructive" : "secondary"
            } className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
              {interview.feedback.recommendation}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
