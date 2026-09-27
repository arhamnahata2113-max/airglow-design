import { useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Mail, LockKeyhole, UserRound, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

type AuthMode = "login" | "signup";

function safeNext(value: unknown) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") ? value : "/account";
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { next?: string };
  const { user } = useAuth();
  const [currentMode, setCurrentMode] = useState(mode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (user) {
    void navigate({ to: safeNext(search.next), replace: true });
    return null;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    if (currentMode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth`,
          data: { display_name: name.trim() || null },
        },
      });
      if (error) toast.error(error.message);
      else if (data.user) {
        const { error: profileError } = await supabase.from("profiles").upsert({ id: data.user.id, display_name: name.trim() || null });
        if (profileError) toast.error(profileError.message);
        setMessage(data.session ? "Your account is ready." : "Check your email to confirm your account, then sign in.");
        if (data.session) await navigate({ to: safeNext(search.next), replace: true });
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) toast.error(error.message);
      else await navigate({ to: safeNext(search.next), replace: true });
    }

    setBusy(false);
  }

  return (
    <div className="glass-strong rounded-3xl p-6 md:p-8">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] glow-ring">
        {currentMode === "signup" ? <UserRound className="h-5 w-5 text-white" /> : <LockKeyhole className="h-5 w-5 text-white" />}
      </div>
      <h1 className="mt-6 text-3xl font-bold">{currentMode === "signup" ? "Create your account" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{currentMode === "signup" ? "Save your details for faster FusionAircon service." : "Sign in to manage your FusionAircon account."}</p>
      <form onSubmit={submit} className="mt-6 space-y-3">
        {currentMode === "signup" && <label className="block"><span className="sr-only">Display name</span><div className="relative"><UserRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Display name" maxLength={80} className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div></label>}
        <label className="block"><span className="sr-only">Email address</span><div className="relative"><Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div></label>
        <label className="block"><span className="sr-only">Password</span><div className="relative"><LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div></label>
        <Button type="submit" disabled={busy} className="h-12 w-full rounded-xl bg-[image:var(--gradient-brand)] text-white hover:opacity-95">{busy ? "Please wait…" : currentMode === "signup" ? "Create account" : "Sign in"}<ArrowRight className="h-4 w-4" /></Button>
      </form>
      {message && <p className="mt-4 flex gap-2 text-sm text-primary"><CheckCircle2 className="h-4 w-4 shrink-0" />{message}</p>}
      <div className="mt-5 flex items-center justify-between text-sm">
        {currentMode === "login" ? <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link> : <span />}
        <button type="button" onClick={() => setCurrentMode(currentMode === "login" ? "signup" : "login")} className="text-muted-foreground hover:text-foreground">{currentMode === "login" ? "Create an account" : "Already have an account? Sign in"}</button>
      </div>
    </div>
  );
}
