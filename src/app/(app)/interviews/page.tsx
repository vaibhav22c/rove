import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { InterviewsList } from "@/components/interviews/interviews-list";
import { Skeleton } from "@/components/ui/skeleton";

export default function InterviewsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header title="Interviews" />
      <div className="flex-1 p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="border-b border-border/80 pb-5">
          <h2 className="text-xl font-bold tracking-tight text-foreground font-sans">Interview Schedule</h2>
          <p className="text-xs text-muted-foreground mt-1">Review upcoming candidate calls, feedback forms, and past details</p>
        </div>
        <Suspense fallback={<InterviewsSkeleton />}>
          <InterviewsList />
        </Suspense>
      </div>
    </div>
  );
}

function InterviewsSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-20 w-full rounded-xl border border-border bg-card/40" />
      ))}
    </div>
  );
}
