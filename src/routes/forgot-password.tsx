import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [
    { title: "Reset your password | FusionAircon" },
    { name: "description", content: "Request a secure FusionAircon password reset email." },
    { property: "og:title", content: "Reset your FusionAircon password" },
    { property: "og:description", content: "Request a secure password reset email." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    if (error) toast.error(error.message);
    else setSent(true);
    setBusy(false);
  }

  return <main className="min-h-screen hero-bg px-4 py-20"><div className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-md place-items-center"><div className="glass-strong w-full rounded-3xl p-6 md:p-8"><Link to="/auth" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link><h1 className="mt-8 text-3xl font-bold">Reset your password</h1><p className="mt-2 text-sm text-muted-foreground">Enter your email and we’ll send a secure reset link.</p>{sent ? <p className="mt-6 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-primary">Check your inbox for the password reset email.</p> : <form onSubmit={submit} className="mt-6 space-y-4"><div className="relative"><Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div><Button type="submit" disabled={busy} className="h-12 w-full rounded-xl bg-[image:var(--gradient-brand)] text-white">{busy ? "Sending…" : "Send reset link"}<Send className="h-4 w-4" /></Button></form>}</div></div></main>;
}
