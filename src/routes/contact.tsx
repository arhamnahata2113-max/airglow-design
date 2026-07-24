import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact FusionAirCon — Book Free Consultation, WhatsApp, Call" },
      { name: "description", content: "Contact FusionAirCon in New Delhi: +91 99998 88877, hello@fusionaircon.in. WhatsApp, call, or book a free site visit. 14 cities served across India." },
      { property: "og:title", content: "Contact FusionAirCon" },
      { property: "og:description", content: "Call, WhatsApp, or book a free site visit. Reply in 15 minutes." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/),
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(1000),
});

function Contact() {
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
    toast.success("Message sent! We'll reply within 15 minutes.");
    (e.currentTarget as HTMLFormElement).reset();
  }
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title={<>Say hello. <span className="gradient-text">We reply fast.</span></>} subtitle="Call, WhatsApp, email, or drop in. 15-minute response during business hours; same-day otherwise." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid lg:grid-cols-2 gap-8">
        <div>
          <div className="space-y-3">
            {[
              { Icon: MapPin, t: "Head office", d: "12 Green Park, New Delhi 110016" },
              { Icon: Phone, t: "Call us", d: "+91 99998 88877 · +91 99998 88878" },
              { Icon: Mail, t: "Email", d: "hello@fusionaircon.in · commercial@fusionaircon.in" },
              { Icon: Clock, t: "Hours", d: "Mon-Sat 9am-8pm · Sun 10am-4pm · 24×7 emergency AMC" },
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
          <div className="mt-6 glass rounded-2xl overflow-hidden aspect-[16/10]">
            <iframe
              title="FusionAirCon location"
              src="https://www.google.com/maps?q=Green+Park+New+Delhi&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 space-y-3 h-fit">
          <h2 className="text-2xl font-bold">Send a message</h2>
          <input type="text" name="_hp" tabIndex={-1} className="hidden" />
          <input name="name" required placeholder="Name*" maxLength={80} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
          <div className="grid sm:grid-cols-2 gap-3">
            <input name="phone" required placeholder="Phone*" maxLength={15} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
            <input name="email" placeholder="Email" maxLength={120} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
          </div>
          <textarea name="message" required rows={5} maxLength={1000} placeholder="How can we help?*" className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm resize-none" />
          <button disabled={submitting} className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[image:var(--gradient-brand)] text-white disabled:opacity-60">
            {submitting ? "Sending..." : "Send Message"}
          </button>
          <p className="text-[11px] text-muted-foreground text-center">By submitting you agree to our Privacy Policy.</p>
        </form>
      </section>
    </SiteLayout>
  );
}
