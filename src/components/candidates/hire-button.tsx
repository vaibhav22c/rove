"use client";

import { useState } from "react";
import { hireCandidate } from "@/lib/actions/candidates";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  candidateId: string;
  onComplete: () => void;
}

export function HireButton({ candidateId, onComplete }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleHire() {
    setLoading(true);
    try {
      await hireCandidate(candidateId);
      toast.success("Candidate hired!");
      onComplete();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to hire candidate");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button size="sm" onClick={handleHire} disabled={loading} className="bg-green-600 hover:bg-green-700">
      {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
      Mark as Hired
    </Button>
  );
}
