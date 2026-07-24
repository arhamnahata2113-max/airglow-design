import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { projects } from "@/data/site";
import { motion } from "motion/react";
import { Building2 } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — 600+ Commercial HVAC Installations | FusionAirCon" },
      { name: "description", content: "Selected projects: Marriott Hotels, Infosys, Phoenix Mall, Apollo Hospitals, DLF Cyber Hub. VRF, chiller, cassette systems delivered across India." },
      { property: "og:title", content: "Featured HVAC Projects" },
      { property: "og:description", content: "Marriott, Infosys, Phoenix, Apollo, DLF — a portfolio of 600+ commercial cooling installations." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Selected work" title={<>600+ commercial sites. <span className="gradient-text">Cooled to spec.</span></>} subtitle="A short shelf of projects we're especially proud of — from hospitality to healthcare." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card-3d glass rounded-2xl p-6 group">
            <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-primary/20 via-white/5 to-white/[0.02] border border-white/10 grid place-items-center">
              <Building2 className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform" />
            </div>
            <div className="mt-4 text-[10px] uppercase tracking-widest text-primary font-semibold">{p.category}</div>
            <div className="mt-1 text-lg font-bold">{p.title}</div>
            <div className="text-sm text-muted-foreground">{p.client}</div>
            <p className="mt-3 text-sm">{p.scope}</p>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}
