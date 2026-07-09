"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getCandidates } from "@/lib/actions/candidates";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import { CANDIDATE_STATUSES } from "@/lib/constants";
import type { CandidateStatus } from "@/lib/constants";
import { Search, Users, Inbox } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface CandidateRow {
  id: string;
  name: string;
  email: string;
  status: CandidateStatus;
  jobTitle: string;
  updatedAt: string;
}

export function DashboardContent() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<CandidateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchCandidates = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCandidates({
        status: statusFilter,
        search: search || undefined,
      });
      setCandidates(data as CandidateRow[]);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchCandidates, 300);
    return () => clearTimeout(timer);
  }, [fetchCandidates]);

  return (
    <div className="flex-1 p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between border-b border-border/80 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Candidates</h2>
          <p className="text-xs text-muted-foreground mt-1">Manage, filter, and track applications across roles</p>
        </div>
        <div className="flex items-center gap-2 bg-muted/40 border border-border px-3 py-1.5 rounded-lg">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-semibold text-foreground">
            {candidates.length} candidate{candidates.length !== 1 ? "s" : ""} Total
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search candidates by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10 border-border bg-card/50 focus:bg-card transition-all"
          />
        </div>
        <Select value={statusFilter} onValueChange={(val) => setStatusFilter(val ?? "all")}>
          <SelectTrigger className="w-full sm:w-52 h-10 border-border bg-card/50">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {CANDIDATE_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-muted/30 border border-border/60 animate-pulse" />
          ))}
        </div>
      ) : candidates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl bg-card/30">
          <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center mb-4">
            <Inbox className="h-5 w-5 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">No candidates found</h3>
          <p className="text-xs text-muted-foreground max-w-xs mt-1">
            {search || statusFilter !== "all"
              ? "No applicants match your current filter settings. Try adjusting the search query or status filter."
              : "Candidates will appear here once they apply to an open job opening."}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card/45 backdrop-blur-sm overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/15">
                  <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground px-6 py-4">Candidate</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground px-6 py-4">Role</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground px-6 py-4">Status</th>
                  <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground px-6 py-4">Last Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {candidates.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => router.push(`/candidates/${c.id}`)}
                    className="hover:bg-muted/20 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4.5">
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{c.name}</span>
                        <span className="text-xs text-muted-foreground mt-0.5">{c.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4.5 text-sm text-muted-foreground font-medium">
                      {c.jobTitle}
                    </td>
                    <td className="px-6 py-4.5">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-6 py-4.5 text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(c.updatedAt), { addSuffix: true })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
