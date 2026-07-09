"use client";

import { useEffect, useState } from "react";
import { getJobs } from "@/lib/actions/jobs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Briefcase, Inbox } from "lucide-react";
import { AddCandidateDialog } from "@/components/candidates/add-candidate-dialog";

interface JobRow {
  id: string;
  title: string;
  description: string;
  skills: string[];
  status: "Open" | "Closed";
  candidateCount: number;
  createdAt: string;
}

export function JobsList() {
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getJobs().then((data) => {
      setJobs(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-40 rounded-lg bg-muted/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Inbox className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">No job openings yet</h3>
        <p className="text-sm text-muted-foreground/70 mt-1">Create your first job opening to get started</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <Card key={job.id} className="group border border-border/80 bg-card/65 backdrop-blur-sm hover:border-border shadow-sm hover:shadow-md transition-all duration-250 flex flex-col justify-between overflow-hidden">
          <CardHeader className="pb-3 px-6 pt-6">
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-sm font-bold leading-snug text-foreground group-hover:text-primary transition-colors">{job.title}</CardTitle>
              <Badge variant={job.status === "Open" ? "default" : "secondary"} className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                {job.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 px-6 pb-6 flex-1 flex flex-col justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">{job.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {job.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-[10px] font-semibold py-0.5 px-2 bg-muted/30 border-border/50 text-muted-foreground">
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3.5 border-t border-border/60 mt-auto">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Users className="h-3.5 w-3.5 text-muted-foreground/70" />
                <span>{job.candidateCount} candidate{job.candidateCount !== 1 ? "s" : ""}</span>
              </div>
              {job.status === "Open" && (
                <AddCandidateDialog jobId={job.id} jobTitle={job.title} />
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
