import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { motion } from "motion/react";
import { Award, Users, Sparkles, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About FusionAirCon — 17 Years of Cooling Expertise Across India" },
      { name: "description", content: "Since 2008 FusionAirCon has cooled 40,000+ homes and 600+ commercial sites across India. Meet the engineering team behind our multi-brand AC dealership." },
      { property: "og:title", content: "About FusionAirCon — HVAC Experts Since 2008" },
      { property: "og:description", content: "40,000+ homes, 600+ commercial projects, 9 world-class brands. Meet our team." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const values = [
    { Icon: Target, t: "Honest pricing", d: "One transparent quote. No hidden install fees, no 'gas top-up' surprises." },
    { Icon: Award, t: "Certified engineers", d: "Every technician is factory-trained on the brand they install — Daikin, Mitsubishi, LG, Blue Star." },
    { Icon: Sparkles, t: "Craft over volume", d: "We turn away 1 in 4 jobs to protect installation quality. It shows in the copper work." },
    { Icon: Users, t: "Customers for life", d: "68% of our sales come from repeat customers and referrals. That's the whole marketing plan." },
  ];
  return (
    <SiteLayout>
      <PageHero eyebrow="About us" title={<>Comfort is <span className="gradient-text">a craft</span>. We've spent 17 years perfecting it.</>} subtitle="FusionAirCon started in 2008 as a two-person shop in Green Park. Today we're 180 engineers strong, serving 14 cities and a client roster that includes Marriott, Infosys, Apollo, and 40,000 Indian homes." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 gap-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Our story</div>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">Started as installers. Built into a national HVAC brand.</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>Our founder Rohit Malhotra spent a decade on Mitsubishi Electric's factory floor before starting FusionAirCon with a promise: no customer should have to choose between "cheap" and "reliable."</p>
            <p>Seventeen years later, that promise has scaled to 180 engineers, 9 brand partnerships, and one of India's best-loved HVAC brands — with a 4.9 Google rating across 2,340 reviews.</p>
            <p>We still install the first AC of every new engineer we hire, ourselves. It keeps us honest about the craft.</p>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { k: "40,000+", v: "Homes cooled" },
            { k: "600+", v: "Commercial sites" },
            { k: "180", v: "Certified engineers" },
            { k: "14", v: "Cities served" },
            { k: "9", v: "Brand partners" },
            { k: "4.9★", v: "Google rating" },
          ].map((s) => (
            <div key={s.v} className="glass rounded-2xl p-5">
              <div className="text-3xl font-bold gradient-text">{s.k}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Our values</div>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">Four principles we don't compromise on</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map(({ Icon, t, d }, i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card-3d glass rounded-2xl p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--gradient-brand)]"><Icon className="h-5 w-5 text-white" /></div>
              <div className="mt-4 font-semibold">{t}</div>
              <p className="text-sm text-muted-foreground mt-1">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
