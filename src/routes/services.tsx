import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { services } from "@/data/site";
import { motion } from "motion/react";
import { Wrench } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "AC Services — Installation, Repair, AMC, Gas Refill | FusionAircon" },
      { name: "description", content: "Professional AC services in India: installation, repair, gas refill, AMC, deep cleaning, uninstallation & relocation. Factory-certified engineers, 6-month workmanship warranty." },
      { property: "og:title", content: "AC Services by FusionAircon" },
      { property: "og:description", content: "Install, repair, AMC, deep-clean, relocate. Certified engineers, same-day response." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Services" title={<>Everything <span className="gradient-text">after</span> the purchase.</>} subtitle="One accountable team for the full lifecycle — install, protect, repair, relocate. Certified engineers, honest quotes, workmanship warranty." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => (
          <motion.div key={s.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card-3d glass rounded-2xl p-6">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-brand)] glow-ring"><Wrench className="h-5 w-5 text-white" /></div>
            <div className="mt-4 text-lg font-semibold">{s.title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}
