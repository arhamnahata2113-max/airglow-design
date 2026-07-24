import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Building2, ArrowRight, LineChart, Cog, HardHat } from "lucide-react";
import { useState } from "react";
import { EnquiryDialog } from "@/components/EnquiryDialog";

export const Route = createFileRoute("/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial HVAC Solutions — VRF, Chillers, Ducted AC | FusionAirCon" },
      { name: "description", content: "End-to-end commercial HVAC: VRF/VRV design, chiller plants, ducted AC, cassette systems, BMS integration. 600+ commercial sites delivered across offices, hotels, retail, healthcare." },
      { property: "og:title", content: "Commercial HVAC — VRF, Chillers, Ducted AC" },
      { property: "og:description", content: "Design, install, and maintain commercial cooling for offices, hotels, retail, and healthcare." },
      { property: "og:url", content: "/commercial" },
    ],
    links: [{ rel: "canonical", href: "/commercial" }],
  }),
  component: Commercial,
});

function Commercial() {
  const [enquiry, setEnquiry] = useState(false);
  return (
    <SiteLayout>
      <EnquiryDialog open={enquiry} onOpenChange={setEnquiry} title="Commercial HVAC Enquiry" />
      <PageHero eyebrow="Commercial HVAC" title={<>From a 5-ton office to a <span className="gradient-text">900 TR chiller</span> plant.</>} subtitle="Turnkey commercial cooling — design, BOQ, install, commission, and lifetime AMC. Trusted by Marriott, Infosys, Apollo, DLF, and Reliance." >
        <button onClick={() => setEnquiry(true)} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[image:var(--gradient-brand)] text-white glow-ring">
          Request Site Survey <ArrowRight className="h-4 w-4" />
        </button>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { Icon: LineChart, t: "Load calc & audit", d: "ASHRAE/ISHRAE-compliant load calculation and energy audit for retrofits." },
          { Icon: Cog, t: "System design", d: "VRF/VRV, chillers, AHUs, cassette, ducted — brand-agnostic recommendation." },
          { Icon: HardHat, t: "Turnkey install", d: "Ducting, piping, insulation, BMS integration, testing & commissioning." },
          { Icon: Building2, t: "Lifetime AMC", d: "Preventive schedules, remote monitoring, guaranteed uptime SLAs." },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="card-3d glass rounded-2xl p-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--gradient-brand)]"><Icon className="h-5 w-5 text-white" /></div>
            <div className="mt-4 font-semibold">{t}</div>
            <p className="text-sm text-muted-foreground mt-1">{d}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="glass-strong rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold">Industries we serve</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Corporate Offices", "Hotels & Hospitality", "Retail & Malls", "Healthcare", "IT/BPO Campuses", "Restaurants & F&B", "Data Centers", "Educational Institutions"].map((i) => (
              <div key={i} className="glass rounded-xl p-4 text-sm font-medium text-center">{i}</div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
