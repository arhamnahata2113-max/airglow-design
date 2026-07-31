import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/site";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — AC Installation, AMC, Pricing Questions Answered | FusionAircon" },
      { name: "description", content: "Common questions about AC brands, installation cost, AMC plans, EMI, warranty, tonnage selection, and gas refills — answered by FusionAircon's HVAC experts." },
      { property: "og:title", content: "FusionAircon FAQ" },
      { property: "og:description", content: "AC brands, installation, AMC, EMI, warranty — all your questions answered." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FAQ,
});

function FAQ() {
  return (
    <SiteLayout>
      <PageHero eyebrow="FAQ" title={<>Answers, before you ask.</>} subtitle="Short, honest answers to the questions we hear most often." />
      <section className="mx-auto max-w-3xl px-4 py-14 space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="glass rounded-2xl p-5 group">
            <summary className="cursor-pointer font-medium flex justify-between items-center list-none gap-3">
              <span>{f.q}</span>
              <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" />
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </section>
    </SiteLayout>
  );
}
