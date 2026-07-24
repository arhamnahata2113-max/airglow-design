import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { brands, products } from "@/data/site";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "AC Brands — Daikin, Mitsubishi, LG, Voltas, Blue Star & More | FusionAirCon" },
      { name: "description", content: "Authorized dealer for 9 premium AC brands: Daikin, Mitsubishi Electric, LG, Voltas, Blue Star, Carrier, Hitachi, Panasonic, Samsung. Best prices, genuine warranty." },
      { property: "og:title", content: "9 Premium AC Brands Under One Roof" },
      { property: "og:description", content: "Authorized dealer with best prices across Daikin, Mitsubishi, LG, Voltas and more." },
      { property: "og:url", content: "/brands" },
    ],
    links: [{ rel: "canonical", href: "/brands" }],
  }),
  component: Brands,
});

function Brands() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Brand partners" title={<>One roof. <span className="gradient-text">Nine world-class</span> AC brands.</>} subtitle="From Japanese precision to Korean innovation to trusted Indian value — we're an authorized dealer for the nine brands worth owning." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {brands.map((b, i) => {
          const count = products.filter((p) => p.brandSlug === b.slug).length;
          return (
            <motion.div key={b.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="card-3d glass rounded-2xl p-6 group">
              <div className="h-16 grid place-items-center">
                <div className="text-2xl font-bold tracking-tight" style={{ color: b.color }}>{b.name}</div>
              </div>
              <div className="text-sm text-muted-foreground text-center mt-2">{b.tagline}</div>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{count} model{count !== 1 ? "s" : ""} in stock</span>
                <Link to="/products" search={{ brand: b.slug } as never} className="inline-flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </section>
    </SiteLayout>
  );
}
