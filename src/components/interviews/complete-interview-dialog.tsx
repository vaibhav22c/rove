"use client";

import { useState } from "react";
import { completeInterview } from "@/lib/actions/interviews";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  interviewId: string;
  onComplete: () => void;
}

export function CompleteInterviewDialog({ interviewId, onComplete }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<"hire" | "no-hire" | "maybe">("hire");
  const [note, setNote] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await completeInterview({ interviewId, recommendation, note });
      toast.success("Feedback recorded");
      setOpen(false);
      onComplete();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to record feedback");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" variant="outline" className="w-full text-xs" />}>
        <CheckCircle className="h-3.5 w-3.5 mr-1" />
        Record Feedback
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Record Interview Feedback</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Recommendation</Label>
            <Select value={recommendation} onValueChange={(v) => v && setRecommendation(v as "hire" | "no-hire" | "maybe")}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hire">Hire</SelectItem>
                <SelectItem value="no-hire">No Hire</SelectItem>
                <SelectItem value="maybe">Maybe</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Feedback Note</Label>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Share your assessment..." rows={4} required />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Feedback
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
