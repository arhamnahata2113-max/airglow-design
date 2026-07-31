import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { motion } from "motion/react";
import { Camera } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — AC Installation & Project Photos | FusionAircon" },
      { name: "description", content: "Photo gallery of FusionAircon AC installations across homes, offices, hotels, retail, and healthcare. Concealed installs, cassette AC, VRF outdoor units, copper piping craft." },
      { property: "og:title", content: "FusionAircon Installation Gallery" },
      { property: "og:description", content: "See the craft: concealed installs, cassette AC, VRF systems, copper piping." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const items = [
  "Concealed split installation — Gurgaon villa",
  "Daikin VRV IV outdoor deck — Marriott",
  "Cassette AC — Phoenix Mall retail",
  "Copper piping detail — 3rd floor riser",
  "Ducted system — corporate boardroom",
  "Window AC install — heritage bungalow",
  "Chiller plant — Infosys Bangalore",
  "Cold room — Reliance cold chain",
  "Panasonic Miraie Wi-Fi commissioning",
  "PM 2.5 filter service — deep clean",
  "AHU room — Apollo ICU wing",
  "Restaurant cassette — DLF Cyber Hub",
];

function Gallery() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Gallery" title={<>The <span className="gradient-text">craft</span>, up close.</>} subtitle="Copper work, concealed installs, cassette runs, chiller decks — a look at the details our engineers obsess over." />
      <section className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {items.map((cap, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.04 }} className="group glass rounded-2xl overflow-hidden">
            <div className={`aspect-square grid place-items-center relative overflow-hidden`} style={{
              background: `linear-gradient(${45 + i * 30}deg, oklch(0.30 0.15 ${240 + i * 8}), oklch(0.15 0.05 260))`
            }}>
              <Camera className="h-10 w-10 text-white/40 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-3 text-[11px] text-muted-foreground line-clamp-2">{cap}</div>
          </motion.div>
        ))}
      </section>
    </SiteLayout>
  );
}
