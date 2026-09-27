import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, Save, UserRound } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({ meta: [
    { title: "My account | FusionAircon" },
    { name: "description", content: "Manage your FusionAircon profile and account details." },
    { property: "og:title", content: "My FusionAircon account" },
    { property: "og:description", content: "Manage your profile and account details." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AccountPage,
});

function AccountPage() {
  const navigate = useNavigate();
  const { user, profile, refreshProfile, signOut } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? "");
  const [username, setUsername] = useState(profile?.username ?? "");
  const [saving, setSaving] = useState(false);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({ id: user.id, display_name: displayName.trim() || null, username: username.trim() || null });
    if (error) toast.error(error.message);
    else { await refreshProfile(); toast.success("Profile saved."); }
    setSaving(false);
  }

  async function logout() {
    await signOut();
    await navigate({ to: "/", replace: true });
  }

  return <SiteLayout><section className="mx-auto max-w-3xl px-4 py-12"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><div className="text-xs uppercase tracking-widest text-muted-foreground">Account</div><h1 className="mt-2 text-4xl font-bold">Your FusionAircon profile</h1><p className="mt-2 text-muted-foreground">Keep your service details ready for faster support.</p></div><Button type="button" variant="ghost" onClick={logout} className="self-start sm:self-auto"><LogOut className="h-4 w-4" /> Sign out</Button></div><form onSubmit={saveProfile} className="glass-strong mt-8 rounded-3xl p-6 md:p-8"><div className="flex items-center gap-4 border-b border-border pb-6"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] glow-ring"><UserRound className="h-6 w-6 text-white" /></div><div><div className="font-semibold">{user?.email}</div><div className="text-sm text-muted-foreground">Authenticated account</div></div></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm"><span className="mb-2 block text-muted-foreground">Display name</span><input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your name" maxLength={80} className="w-full rounded-xl border border-input bg-background/40 px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm"><span className="mb-2 block text-muted-foreground">Username</span><input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="your-handle" maxLength={40} className="w-full rounded-xl border border-input bg-background/40 px-3 py-3 outline-none focus:border-primary" /></label></div><Button type="submit" disabled={saving} className="mt-6 h-11 rounded-xl bg-[image:var(--gradient-brand)] text-white"><Save className="h-4 w-4" />{saving ? "Saving…" : "Save profile"}</Button></form></section></SiteLayout>;
}
