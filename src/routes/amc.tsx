import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { amcPlans } from "@/data/site";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";
import { EnquiryDialog } from "@/components/EnquiryDialog";

export const Route = createFileRoute("/amc")({
  head: () => ({
    meta: [
      { title: "AC AMC Plans — Annual Maintenance Contracts from ₹1,999 | FusionAirCon" },
      { name: "description", content: "Comprehensive AC AMC plans starting ₹1,999/year. Preventive visits, gas top-up, spare parts, priority response. Protect your AC investment year-round." },
      { property: "og:title", content: "AC AMC Plans — From ₹1,999 / Year" },
      { property: "og:description", content: "3 plans: Basic Care, Comprehensive, Elite Cover. Priority response, spare parts covered." },
      { property: "og:url", content: "/amc" },
    ],
    links: [{ rel: "canonical", href: "/amc" }],
  }),
  component: AMC,
});

function AMC() {
  const [enquiry, setEnquiry] = useState<{ open: boolean; plan?: string }>({ open: false });
  return (
    <SiteLayout>
      <EnquiryDialog open={enquiry.open} onOpenChange={(v) => setEnquiry({ open: v })} title={enquiry.plan ? `Book ${enquiry.plan} AMC` : "Book AMC"} productName={enquiry.plan} />
      <PageHero eyebrow="AMC plans" title={<>Cool. <span className="gradient-text">Protected.</span> Year after year.</>} subtitle="Preventive maintenance, priority response, and parts coverage — bundled into one predictable annual plan. Pick what fits." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-3 gap-4">
        {amcPlans.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className={`glass rounded-3xl p-7 relative ${p.highlight ? "glow-ring border-primary/40" : ""}`}>
            {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[image:var(--gradient-brand)] text-white">Most Popular</div>}
            <div className="text-lg font-semibold">{p.name}</div>
            <div className="mt-4 flex items-baseline gap-2">
              <div className="text-4xl font-bold gradient-text">₹{p.price.toLocaleString("en-IN")}</div>
              <div className="text-xs text-muted-foreground">{p.period}</div>
            </div>
            <div className="mt-6 space-y-2.5">
              {p.features.map((f) => (
                <div key={f} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {f}</div>
              ))}
            </div>
            <button onClick={() => setEnquiry({ open: true, plan: p.name })} className={`mt-7 w-full py-2.5 rounded-xl text-sm font-semibold ${p.highlight ? "bg-[image:var(--gradient-brand)] text-white glow-ring" : "glass hover:bg-white/10"}`}>Book {p.name}</button>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}
