import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { CandidateProfile } from "@/components/candidates/candidate-profile";
import { Skeleton } from "@/components/ui/skeleton";

export default async function CandidateProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="flex flex-col h-screen">
      <Header title="Candidate Profile" />
      <Suspense fallback={<ProfileSkeleton />}>
        <CandidateProfile candidateId={id} />
      </Suspense>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="flex-1 p-6 space-y-6">
      <Skeleton className="h-32 w-full" />
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <Skeleton className="h-64" />
        </div>
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
