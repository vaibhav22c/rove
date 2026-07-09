"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="w-full max-w-sm px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-extrabold text-xl shadow-md shadow-primary/10">
          R
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-sans">ROVE Hire</h1>
        <p className="mt-1 text-xs text-muted-foreground font-medium">
          Internal recruitment & staffing platform
        </p>
      </div>

      <Card className="border border-border/80 shadow-sm bg-card/65 backdrop-blur-sm">
        <CardHeader className="space-y-1.5 pb-4 px-6 pt-6 border-b border-border/50">
          <CardTitle className="text-lg font-bold text-foreground">Sign in</CardTitle>
          <CardDescription className="text-xs">
            Enter your HR credentials to access the recruiter dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-5 px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="hr@rove.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-border/80 bg-card/50"
                required
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-border/80 bg-card/50"
                required
              />
            </div>
            {error && (
              <p className="text-xs font-semibold text-destructive mt-1">{error}</p>
            )}
            <Button type="submit" className="w-full font-semibold text-xs py-2.5 shadow-sm mt-2" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign in
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="w-full max-w-sm px-4 animate-pulse"><div className="h-[360px] rounded-2xl border border-border bg-card/40" /></div>}>
      <SignInForm />
    </Suspense>
  );
}
