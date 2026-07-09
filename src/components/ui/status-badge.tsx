import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import type { CandidateStatus } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: CandidateStatus }) {
  return (
    <Badge variant="secondary" className={cn("font-medium", STATUS_COLORS[status])}>
      {status}
    </Badge>
  );
}
