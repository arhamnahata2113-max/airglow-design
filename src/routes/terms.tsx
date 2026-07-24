import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | FusionAirCon" },
      { name: "description", content: "FusionAirCon terms and conditions covering purchases, installation, warranty, AMC, cancellations, refunds, and dispute resolution." },
      { property: "og:title", content: "Terms & Conditions — FusionAirCon" },
      { property: "og:description", content: "Purchase, installation, warranty, AMC, and refund terms." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Terms & Conditions" subtitle="The rules of engagement, in plain English." />
      <section className="mx-auto max-w-3xl px-4 py-14 space-y-6 text-sm text-muted-foreground leading-relaxed">
        {[
          { t: "1. Products & pricing", d: "All prices are inclusive of GST unless stated otherwise. Prices are subject to change; the price at the time of order confirmation is final." },
          { t: "2. Installation", d: "Standard installation covers copper piping up to 3 metres, drainage, and single-phase wall mount. Additional length, concealed piping, or high-rise installations are quoted separately after a site survey." },
          { t: "3. Warranty", d: "All products carry the manufacturer's warranty (typically 1 year comprehensive + 10 years compressor for inverter models). Installation carries a 6-month workmanship warranty from FusionAirCon." },
          { t: "4. AMC", d: "AMC plans are per-AC-unit, per-year. Coverage terms differ by plan; refer to the plan document. Priority response applies only during business hours except for the Elite Cover plan." },
          { t: "5. Cancellation & refund", d: "Order cancellations before installation: full refund. After installation: only manufacturing defects covered under manufacturer warranty. Custom commercial orders are non-refundable once BOQ is signed." },
          { t: "6. Liability", d: "FusionAirCon's liability is limited to the value of the product or service purchased. We are not liable for consequential damages including but not limited to loss of business or comfort." },
          { t: "7. Governing law", d: "These terms are governed by the laws of India. Disputes will be subject to the exclusive jurisdiction of courts in New Delhi." },
        ].map((s) => (
          <div key={s.t}>
            <h2 className="text-lg font-semibold text-foreground">{s.t}</h2>
            <p className="mt-2">{s.d}</p>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
