import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { JobsList } from "@/components/jobs/jobs-list";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header title="Jobs" />
      <div className="flex-1 p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="flex items-center justify-between border-b border-border/80 pb-5">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground font-sans">Job Openings</h2>
            <p className="text-xs text-muted-foreground mt-1">Manage active openings and invite candidates to apply</p>
          </div>
          <Link href="/jobs/new">
            <Button size="sm" className="font-semibold text-xs py-2 shadow-sm">
              <Plus className="h-3.5 w-3.5 mr-2" />
              Create Opening
            </Button>
          </Link>
        </div>
        <Suspense fallback={<JobsSkeleton />}>
          <JobsList />
        </Suspense>
      </div>
    </div>
  );
}

function JobsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <Skeleton key={i} className="h-44 rounded-xl border border-border bg-card/40" />
      ))}
    </div>
  );
}
