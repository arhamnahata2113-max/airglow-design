import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { testimonials } from "@/data/site";
import { motion } from "motion/react";
import { Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — 4.9★ Across 2,340 Reviews | FusionAirCon" },
      { name: "description", content: "Read what customers say about FusionAirCon AC dealership: 4.9-star average across 2,340 Google reviews from homeowners, designers, and facilities heads." },
      { property: "og:title", content: "Customer Reviews — FusionAirCon" },
      { property: "og:description", content: "2,340 reviews. 4.9-star average. Real customers, real installations." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Testimonials" title={<><span className="gradient-text">4.9 stars</span>. 2,340 reviews. Zero shortcuts.</>} subtitle="Every review below is from a real, verified customer. We don't screen for negative ones." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.05 }} className="glass rounded-2xl p-6">
            <div className="flex gap-0.5">{Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-primary text-primary" />)}</div>
            <p className="mt-4 text-sm">"{t.quote}"</p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role} · {t.city}</div>
            </div>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}
