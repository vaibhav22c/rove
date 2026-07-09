"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createJob } from "@/lib/actions/jobs";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function NewJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [status, setStatus] = useState<"Open" | "Closed">("Open");

  function addSkill() {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput("");
    }
  }

  function removeSkill(skill: string) {
    setSkills(skills.filter((s) => s !== skill));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (skills.length === 0) {
      toast.error("Add at least one skill");
      return;
    }
    setLoading(true);
    try {
      await createJob({ title, description, skills, status });
      toast.success("Job opening created");
      router.push("/jobs");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create job");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-screen overflow-y-auto">
      <Header title="Jobs" />
      <div className="flex-1 p-8 max-w-2xl mx-auto w-full space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <Link href="/jobs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-all">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Jobs
        </Link>
 
        <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
          <CardHeader className="pb-4 border-b border-border/60">
            <CardTitle className="text-base font-bold tracking-tight text-foreground">New Job Opening</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Job Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Senior Frontend Engineer" className="border-border/80 bg-card/50" required />
              </div>
 
              <div className="space-y-2">
                <Label htmlFor="description" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the role, responsibilities, and requirements..." className="border-border/80 bg-card/50 text-xs leading-relaxed" rows={6} required />
              </div>
 
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Required Skills</Label>
                <div className="flex gap-2">
                  <Input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Type a skill and press Enter"
                    className="border-border/80 bg-card/50"
                  />
                  <Button type="button" variant="outline" onClick={addSkill} className="font-semibold text-xs shrink-0">Add</Button>
                </div>
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="gap-1.5 text-xs font-semibold py-0.5 px-2 bg-muted border-border/40">
                        {skill}
                        <button type="button" onClick={() => removeSkill(skill)} className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
 
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Status</Label>
                <Select value={status} onValueChange={(v) => v && setStatus(v as "Open" | "Closed")}>
                  <SelectTrigger className="w-40 border-border/80 bg-card/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
 
              <Button type="submit" disabled={loading} className="w-full font-semibold text-xs py-2.5 shadow-sm mt-2">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Job Opening
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
