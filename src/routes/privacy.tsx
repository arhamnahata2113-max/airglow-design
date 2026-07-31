import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | FusionAircon" },
      { name: "description", content: "FusionAircon privacy policy: how we collect, use, and protect your personal data when you enquire, book service, or purchase from us." },
      { property: "og:title", content: "Privacy Policy — FusionAircon" },
      { property: "og:description", content: "How FusionAircon collects, uses, and protects your data." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated March 2026. We take your data seriously — here's the plain-English version." />
      <section className="mx-auto max-w-3xl px-4 py-14 space-y-6 text-sm text-muted-foreground leading-relaxed">
        {[
          { t: "1. Information we collect", d: "When you submit an enquiry, book a service, or purchase from us, we collect your name, phone number, email, address, and any details relevant to your AC purchase or service." },
          { t: "2. How we use it", d: "Strictly to respond to your enquiry, deliver the service you booked, provide warranty support, and (if you opt in) send occasional service reminders and offers. We never sell your data." },
          { t: "3. Who we share it with", d: "Our authorized service partners in your city, the brand manufacturer for warranty claims, and our payment gateway. We use industry-standard encryption in transit and at rest." },
          { t: "4. Cookies & analytics", d: "We use Google Analytics to understand aggregate site usage. You can opt out via your browser settings. We do not use invasive cross-site trackers." },
          { t: "5. Your rights", d: "You can request access, correction, or deletion of your personal data at any time by writing to privacy@fusionaircon.in. We respond within 7 working days." },
          { t: "6. Data retention", d: "Enquiry records: 2 years. Purchase & warranty records: 12 years (to service the compressor warranty). AMC records: for the duration of the plan + 3 years." },
          { t: "7. Contact", d: "Questions about this policy: privacy@fusionaircon.in or 12 Green Park, New Delhi 110016." },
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
