"use client";

import { useState, useEffect, use } from "react";
import { validateMagicLink, submitCandidateApplication } from "@/lib/actions/candidates";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";

export default function ApplyPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const [status, setStatus] = useState<"loading" | "valid" | "expired" | "used" | "invalid" | "submitted">("loading");
  const [candidateName, setCandidateName] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    phone: "",
    location: "",
    currentRole: "",
    noticePeriod: "",
    salaryExpectation: "",
    linkedin: "",
  });

  useEffect(() => {
    validateMagicLink(token).then((result) => {
      if (result.valid) {
        setStatus("valid");
        setCandidateName(result.candidateName || "");
      } else {
        setStatus(result.reason);
      }
    });
  }, [token]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await submitCandidateApplication(token, form);
      setStatus("submitted");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (status === "expired") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
        <Card className="max-w-md w-full text-center border border-border/80 bg-card/65 backdrop-blur-sm shadow-sm animate-in fade-in scale-in duration-300">
          <CardContent className="pt-10 pb-10 px-6">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6 text-amber-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Application Link Expired</h2>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
              This secure application form link is no longer active. Please get in touch with our recruiting team to request a new link.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === "used") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
        <Card className="max-w-md w-full text-center border border-border/80 bg-card/65 backdrop-blur-sm shadow-sm animate-in fade-in scale-in duration-300">
          <CardContent className="pt-10 pb-10 px-6">
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Form Already Submitted</h2>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
              We have already received your application details. Our recruiting team is reviewing your profile and will update you shortly.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === "invalid") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
        <Card className="max-w-md w-full text-center border border-border/80 bg-card/65 backdrop-blur-sm shadow-sm animate-in fade-in scale-in duration-300">
          <CardContent className="pt-10 pb-10 px-6">
            <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Invalid Access Link</h2>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
              This application link appears to be invalid. Please verify the URL from your email or contact the HR team.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === "submitted") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
        <Card className="max-w-md w-full text-center border border-border/80 bg-card/65 backdrop-blur-sm shadow-sm animate-in fade-in scale-in duration-300">
          <CardContent className="pt-10 pb-10 px-6">
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Application Submitted!</h2>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
              Thank you{candidateName ? `, ${candidateName}` : ""}! Your information has been successfully received. We will look through your details and follow up on the next steps.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
      <div className="w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-base shadow-sm">
            R
          </div>
          <h1 className="text-lg font-bold tracking-tight text-foreground">ROVE Hire</h1>
        </div>

        <Card className="border border-border/80 bg-card/65 backdrop-blur-sm shadow-sm">
          <CardHeader className="pb-4 px-6 pt-6 border-b border-border/50">
            <CardTitle className="text-lg font-bold text-foreground">Complete Your Application</CardTitle>
            <CardDescription className="text-xs">
              {candidateName ? `Hi ${candidateName}, p` : "P"}lease fill in the following details to complete your profile registration.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5 px-6 pb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Phone Number</Label>
                <Input id="phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+91 98765 43210" className="border-border/80 bg-card/50" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="location" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Current Location</Label>
                <Input id="location" value={form.location} onChange={(e) => updateField("location", e.target.value)} placeholder="Bangalore, India" className="border-border/80 bg-card/50" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="currentRole" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Current Role</Label>
                <Input id="currentRole" value={form.currentRole} onChange={(e) => updateField("currentRole", e.target.value)} placeholder="Senior Software Engineer" className="border-border/80 bg-card/50" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="noticePeriod" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Notice Period</Label>
                <Input id="noticePeriod" value={form.noticePeriod} onChange={(e) => updateField("noticePeriod", e.target.value)} placeholder="30 days" className="border-border/80 bg-card/50" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="salary" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Salary Expectation</Label>
                <Input id="salary" value={form.salaryExpectation} onChange={(e) => updateField("salaryExpectation", e.target.value)} placeholder="INR 25,00,000 per annum" className="border-border/80 bg-card/50" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="linkedin" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">LinkedIn URL</Label>
                <Input id="linkedin" type="url" value={form.linkedin} onChange={(e) => updateField("linkedin", e.target.value)} placeholder="https://linkedin.com/in/yourname" className="border-border/80 bg-card/50" />
              </div>
              <Button type="submit" className="w-full font-semibold text-xs py-2.5 shadow-sm mt-2" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
