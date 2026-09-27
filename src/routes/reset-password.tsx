import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole, Save } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Choose a new password | FusionAircon" },
    { name: "description", content: "Choose a new secure password for your FusionAircon account." },
    { property: "og:title", content: "Choose a new FusionAircon password" },
    { property: "og:description", content: "Choose a new secure password for your account." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const query = new URLSearchParams(window.location.search);
    setReady(hash.get("type") === "recovery" || query.get("code") !== null);
    const { data: subscription } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    return () => subscription.subscription.unsubscribe();
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 6) return toast.error("Use at least 6 characters.");
    if (password !== confirm) return toast.error("Passwords do not match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) toast.error(error.message);
    else {
      toast.success("Password updated.");
      await navigate({ to: "/account", replace: true });
    }
    setBusy(false);
  }

  return <main className="min-h-screen hero-bg px-4 py-20"><div className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-md place-items-center"><div className="glass-strong w-full rounded-3xl p-6 md:p-8"><Link to="/auth" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link><h1 className="mt-8 text-3xl font-bold">Choose a new password</h1>{!ready ? <p className="mt-3 text-sm text-muted-foreground">Open the reset link from your email to continue.</p> : <form onSubmit={submit} className="mt-6 space-y-3"><div className="relative"><LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div><div className="relative"><LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input required type="password" minLength={6} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm new password" className="w-full rounded-xl border border-input bg-background/40 py-3 pl-10 pr-3 text-sm outline-none focus:border-primary" /></div><Button type="submit" disabled={busy} className="h-12 w-full rounded-xl bg-[image:var(--gradient-brand)] text-white">{busy ? "Saving…" : "Save new password"}<Save className="h-4 w-4" /></Button></form>}</div></div></main>;
}
