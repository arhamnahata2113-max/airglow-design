import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/data/site";
import { motion } from "motion/react";
import { Clock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "AC Blog — Buying Guides, Maintenance Tips, HVAC Insights | FusionAircon" },
      { name: "description", content: "Expert HVAC content: AC buying guides, inverter comparisons, tonnage selection, AMC value analysis, energy saving tips, and commercial cooling deep-dives." },
      { property: "og:title", content: "FusionAircon Blog — HVAC Guides & Tips" },
      { property: "og:description", content: "Inverter vs non-inverter, tonnage guides, AMC math, energy-saving tips." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

function Blog() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Journal" title={<>HVAC, <span className="gradient-text">honestly</span>.</>} subtitle="Buying guides, cost breakdowns, and hard-earned engineering tips. No sponsored fluff." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {blogPosts.map((p, i) => (
          <motion.article key={p.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.05 }} className="card-3d glass rounded-2xl overflow-hidden">
            <div className="aspect-[16/9]" style={{ background: `linear-gradient(${120 + i * 40}deg, oklch(0.30 0.18 ${240 + i * 12}), oklch(0.15 0.04 260))` }} />
            <div className="p-6">
              <div className="text-[10px] uppercase tracking-widest text-primary font-semibold">{p.category}</div>
              <h2 className="mt-2 text-lg font-bold leading-snug">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{p.date}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.readTime}</span>
              </div>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">Read more <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </motion.article>
        ))}
      </section>
    </SiteLayout>
  );
}
