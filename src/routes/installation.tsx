import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Calendar, MapPin, Wrench, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/installation")({
  head: () => ({
    meta: [
      { title: "AC Installation Service — Book Online, Same-Day | FusionAirCon" },
      { name: "description", content: "Book professional AC installation online. Starting ₹1,499. Factory-trained engineers, copper piping, drainage, stabilizer wiring. 6-month workmanship warranty." },
      { property: "og:title", content: "Book AC Installation — Same Day Available" },
      { property: "og:description", content: "Factory-trained engineers, 6-month workmanship warranty. From ₹1,499." },
      { property: "og:url", content: "/installation" },
    ],
    links: [{ rel: "canonical", href: "/installation" }],
  }),
  component: Installation,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/),
  address: z.string().trim().min(5).max(200),
  brand: z.string().trim().max(50),
  tonnage: z.string(),
  preferred: z.string(),
});

function Installation() {
  const [submitting, setSubmitting] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data._hp) return;
    const parsed = schema.safeParse(data);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    toast.success("Booked! Our engineer will call to confirm the slot.");
    (e.currentTarget as HTMLFormElement).reset();
  }

  return (
    <SiteLayout>
      <PageHero eyebrow="Installation" title={<>Factory-standard <span className="gradient-text">installation</span>. Same day, done right.</>} subtitle="Copper piping, drainage, wall mount, stabilizer wiring, and a pressure test — before we leave. 6-month warranty on our workmanship." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">What's included</h2>
          <div className="mt-4 space-y-3">
            {[
              { Icon: Wrench, t: "Standard install kit", d: "3m copper pair (½\"+¼\"), drain pipe, wall bracket, mounting hardware." },
              { Icon: ShieldCheck, t: "Pressure & leak test", d: "N₂ pressure test, vacuum, and gas charge check before commissioning." },
              { Icon: Calendar, t: "6-month workmanship warranty", d: "We come back free if there's any install-related issue." },
              { Icon: MapPin, t: "Site visit if needed", d: "Free pre-install survey for concealed/high-rise/duct work." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="glass rounded-2xl p-4 flex gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 border border-primary/20 shrink-0"><Icon className="h-4 w-4 text-primary" /></div>
                <div>
                  <div className="font-semibold text-sm">{t}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{d}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 glass rounded-2xl p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Starting</div>
            <div className="mt-1 text-3xl font-bold gradient-text">₹1,499</div>
            <div className="text-xs text-muted-foreground mt-1">Standard split AC install. Concealed/duct/high-rise quoted after survey.</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 space-y-3">
          <h2 className="text-2xl font-bold">Book installation</h2>
          <input type="text" name="_hp" tabIndex={-1} className="hidden" />
          <input name="name" required placeholder="Name*" maxLength={80} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
          <input name="phone" required placeholder="Phone*" maxLength={15} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
          <input name="address" required placeholder="Full address*" maxLength={200} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input name="brand" placeholder="AC brand" maxLength={50} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
            <select name="tonnage" className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm">
              <option>1 Ton</option>
              <option>1.5 Ton</option>
              <option>2 Ton</option>
              <option>3 Ton</option>
            </select>
          </div>
          <input type="date" name="preferred" required className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm" min={new Date().toISOString().split("T")[0]} />
          <button disabled={submitting} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[image:var(--gradient-brand)] text-white disabled:opacity-60">
            {submitting ? "Booking..." : "Book Installation Slot"}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
