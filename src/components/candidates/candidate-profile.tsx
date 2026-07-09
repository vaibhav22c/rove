"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getCandidate } from "@/lib/actions/candidates";
import { StatusBadge } from "@/components/ui/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Download,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Clock,
  Calendar,
  FileText,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";
import type { CandidateStatus } from "@/lib/constants";
import { ScheduleInterviewDialog } from "@/components/interviews/schedule-interview-dialog";
import { CompleteInterviewDialog } from "@/components/interviews/complete-interview-dialog";
import { GenerateOfferDialog } from "@/components/documents/generate-offer-dialog";
import { RejectDialog } from "@/components/candidates/reject-dialog";
import { HireButton } from "@/components/candidates/hire-button";
import { CandidateTimeline } from "@/components/candidates/candidate-timeline";
import Link from "next/link";

type CandidateData = Awaited<ReturnType<typeof getCandidate>>;

export function CandidateProfile({ candidateId }: { candidateId: string }) {
  const router = useRouter();
  const [candidate, setCandidate] = useState<CandidateData>(null);
  const [loading, setLoading] = useState(true);

  const fetchCandidate = useCallback(async () => {
    const data = await getCandidate(candidateId);
    setCandidate(data);
    setLoading(false);
  }, [candidateId]);

  useEffect(() => {
    fetchCandidate();
  }, [fetchCandidate]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Candidate not found</p>
      </div>
    );
  }

  const status = candidate.status as CandidateStatus;
  const isTerminal = status === "Hired" || status === "Rejected";
  const hasCompletedInterview = candidate.interviews.some((i) => i.status === "Completed");
  const hasOffer = candidate.documents.some((d) => d.type === "Offer");

  const showScheduleInterview = status === "Form Submitted" || status === "Interview Scheduled";
  const showGenerateOffer = (status === "Interview Scheduled" || status === "Offer Sent") && hasCompletedInterview;
  const showHire = status === "Offer Sent" && hasOffer;
  const showReject = !isTerminal;

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-8 space-y-6 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-all">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
        </Link>
 
        {/* Header Card */}
        <Card className="shadow-sm border-border/80 bg-card/65 backdrop-blur-sm overflow-hidden">
          <CardContent className="pt-6 px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border/60">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">{candidate.name}</h2>
                  <StatusBadge status={status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  Applied for <span className="font-semibold text-foreground bg-muted/60 px-2 py-0.5 rounded text-[11px]">{candidate.jobTitle}</span>
                </p>
              </div>
              <div className="flex gap-2 flex-wrap items-center">
                {showScheduleInterview && (
                  <ScheduleInterviewDialog candidateId={candidateId} onComplete={fetchCandidate} />
                )}
                {showGenerateOffer && (
                  <GenerateOfferDialog candidateId={candidateId} candidateName={candidate.name} onComplete={fetchCandidate} />
                )}
                {showHire && <HireButton candidateId={candidateId} onComplete={fetchCandidate} />}
                {showReject && <RejectDialog candidateId={candidateId} onComplete={fetchCandidate} />}
              </div>
            </div>
 
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 pt-6 text-xs">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground/75" />
                <span className="truncate text-foreground font-medium">{candidate.email}</span>
              </div>
              {candidate.phone && (
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0 text-muted-foreground/75" />
                  <span className="text-foreground font-medium">{candidate.phone}</span>
                </div>
              )}
              {candidate.location && (
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-muted-foreground/75" />
                  <span className="text-foreground font-medium">{candidate.location}</span>
                </div>
              )}
              {candidate.currentRole && (
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground/75" />
                  <span className="text-foreground font-medium">{candidate.currentRole}</span>
                </div>
              )}
              {candidate.noticePeriod && (
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0 text-muted-foreground/75" />
                  <span className="text-foreground font-medium">{candidate.noticePeriod} Notice</span>
                </div>
              )}
              {candidate.salaryExpectation && (
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <span className="h-4 w-4 flex items-center justify-center text-xs font-bold shrink-0 text-muted-foreground/75">$</span>
                  <span className="text-foreground font-medium">{candidate.salaryExpectation}</span>
                </div>
              )}
              {candidate.linkedin && (
                <a href={candidate.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-primary hover:text-primary/80 transition-all font-semibold">
                  <ExternalLink className="h-4 w-4 shrink-0 text-primary/75" />
                  <span>LinkedIn Profile</span>
                </a>
              )}
            </div>
 
            {candidate.rejectionReason && (
              <div className="mt-6 rounded-xl bg-destructive/5 border border-destructive/15 p-4 animate-in slide-in-from-top-1">
                <p className="text-xs font-bold text-destructive">Rejection Reason</p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{candidate.rejectionReason}</p>
              </div>
            )}
          </CardContent>
        </Card>
 
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <CandidateTimeline timeline={candidate.timeline} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resume */}
            <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
              <CardHeader className="pb-3 border-b border-border/60">
                <CardTitle className="text-xs font-bold tracking-tight uppercase text-muted-foreground">Resume</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <a href={candidate.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="w-full text-xs font-semibold py-2">
                    <Download className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
                    {candidate.resumeFileName}
                  </Button>
                </a>
              </CardContent>
            </Card>
 
            {/* Interviews */}
            {candidate.interviews.length > 0 && (
              <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
                <CardHeader className="pb-3 border-b border-border/60">
                  <CardTitle className="text-xs font-bold tracking-tight uppercase text-muted-foreground">Interviews</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-3.5">
                  {candidate.interviews.map((interview) => (
                    <div key={interview.id} className="rounded-xl border border-border/80 bg-background/50 p-3.5 space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-[10px] font-semibold">{interview.type}</Badge>
                        <Badge variant={interview.status === "Completed" ? "default" : "secondary"} className="text-[10px] font-semibold">
                          {interview.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1.5 font-medium">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground/75" />
                          <span>{format(new Date(interview.date), "MMM d, yyyy 'at' h:mm a")}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-muted-foreground/75" />
                          <span>Interviewer: {interview.interviewer}</span>
                        </div>
                      </div>
                      {interview.feedback && (
                        <div className="mt-2 rounded-lg bg-muted/60 border border-border/60 p-3 text-xs leading-normal">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="font-semibold text-foreground">Recommendation:</span>
                            <Badge variant={
                              interview.feedback.recommendation === "hire" ? "default" :
                              interview.feedback.recommendation === "no-hire" ? "destructive" : "secondary"
                            } className="text-[9px] font-bold uppercase tracking-wider">
                              {interview.feedback.recommendation}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground font-medium text-[11px] leading-relaxed">{interview.feedback.note}</p>
                        </div>
                      )}
                      {interview.status === "Scheduled" && (
                        <div className="pt-1">
                          <CompleteInterviewDialog interviewId={interview.id} onComplete={fetchCandidate} />
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
 
            {/* Documents */}
            {candidate.documents.length > 0 && (
              <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
                <CardHeader className="pb-3 border-b border-border/60">
                  <CardTitle className="text-xs font-bold tracking-tight uppercase text-muted-foreground">Documents</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-2">
                  {candidate.documents.map((doc) => (
                    <a key={doc.id} href={doc.blobUrl} target="_blank" rel="noopener noreferrer" className="block">
                      <Button variant="outline" size="sm" className="w-full justify-start text-xs font-semibold py-2">
                        <FileText className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
                        <span className="truncate">{doc.type === "Offer" ? "Offer Letter" : "NDA"}</span>
                        <span className="text-[10px] text-muted-foreground ml-auto font-normal">{format(new Date(doc.createdAt), "MMM d, yyyy")}</span>
                      </Button>
                    </a>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
