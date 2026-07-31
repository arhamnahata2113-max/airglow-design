import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { products } from "@/data/site";
import { Snowflake, Check, ArrowLeft, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { EnquiryDialog } from "@/components/EnquiryDialog";
import { EmiCalculator } from "@/components/EmiCalculator";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Product not found" }] };
    return {
      meta: [
        { title: `${p.name} — Best Price ₹${p.price.toLocaleString("en-IN")} | FusionAircon` },
        { name: "description", content: `${p.name} at ₹${p.price.toLocaleString("en-IN")} (MRP ₹${p.mrp.toLocaleString("en-IN")}). ${p.features.join(", ")}. Free installation, EMI available.` },
        { property: "og:title", content: `${p.name} — ₹${p.price.toLocaleString("en-IN")}` },
        { property: "og:description", content: `${p.tonnage} Ton ${p.stars}-Star ${p.type} AC. ${p.features.slice(0, 2).join(", ")}.` },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${p.id}` },
      ],
      links: [{ rel: "canonical", href: `/products/${p.id}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          brand: { "@type": "Brand", name: p.brand },
          offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock" },
        }),
      }],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-primary">← Back to products</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => <div className="p-8">Error: {error.message}</div>,
  component: ProductDetail,
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData();
  const [enquiry, setEnquiry] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);

  return (
    <SiteLayout>
      <EnquiryDialog open={enquiry} onOpenChange={setEnquiry} productName={p.name} />
      <section className="mx-auto max-w-7xl px-4 py-8">
        <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to products
        </Link>

        <div className="mt-6 grid lg:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-8 aspect-square grid place-items-center relative overflow-hidden">
            <div className="absolute inset-0 hero-bg opacity-40" />
            <Snowflake className="relative h-48 w-48 text-primary/50" />
            <div className="absolute top-4 left-4 text-[10px] px-2.5 py-1 rounded-full bg-green-500/20 text-green-300 border border-green-500/30 font-semibold">{discount}% OFF</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.brand}</div>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{p.name}</h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full glass">{p.tonnage} Ton</span>
              <span className="text-xs px-2.5 py-1 rounded-full glass">{p.stars}-Star</span>
              <span className="text-xs px-2.5 py-1 rounded-full glass">{p.type}</span>
              {p.inverter && <span className="text-xs px-2.5 py-1 rounded-full glass">Inverter</span>}
            </div>
            <div className="mt-6 flex items-baseline gap-3">
              <div className="text-4xl font-bold gradient-text">₹{p.price.toLocaleString("en-IN")}</div>
              <div className="text-lg text-muted-foreground line-through">₹{p.mrp.toLocaleString("en-IN")}</div>
              <div className="text-sm text-green-400 font-semibold">Save ₹{(p.mrp - p.price).toLocaleString("en-IN")}</div>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">Inclusive of GST. Free standard installation.</div>

            <div className="mt-6 space-y-2">
              {p.features.map((f: string) => (
                <div key={f} className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {f}</div>
              ))}
              <div className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> 1 Year Comprehensive + 10 Year Compressor Warranty</div>
              <div className="flex items-start gap-2 text-sm"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Free installation + 6-month workmanship warranty</div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button onClick={() => setEnquiry(true)} className="px-4 py-3 rounded-xl text-sm font-semibold bg-[image:var(--gradient-brand)] text-white glow-ring">Get Best Price</button>
              <a href="tel:+919999888877" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold glass hover:bg-white/10"><Phone className="h-4 w-4" /> Call</a>
              <a href={`https://wa.me/919999888877?text=${encodeURIComponent(`Hi, quote for ${p.name}`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold glass hover:bg-white/10"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Specifications</h2>
            <div className="glass rounded-2xl divide-y divide-white/10">
              {[
                ["Brand", p.brand],
                ["Model", p.name],
                ["Tonnage", `${p.tonnage} Ton`],
                ["Energy Rating", `${p.stars}-Star BEE`],
                ["Type", p.type],
                ["Compressor", p.inverter ? "Inverter" : "Fixed Speed"],
                ["Refrigerant", "R32 (eco-friendly)"],
                ["Warranty", "1 yr comprehensive + 10 yr compressor"],
              ].map(([k, v]) => (
                <div key={k} className="px-5 py-3 flex justify-between text-sm">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
            {p.details && p.details.length > 0 && (
              <div className="mt-4 glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setShowDetails((s) => !s)}
                  className="w-full px-5 py-3 flex items-center justify-between text-sm font-semibold hover:bg-white/5 transition-colors"
                  aria-expanded={showDetails}
                >
                  Detailed Specifications
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${showDetails ? "rotate-180" : ""}`} />
                </button>
                {showDetails && (
                  <div className="px-5 pb-4 space-y-3 border-t border-white/10">
                    {p.details.map((d: { label: string; value: string }) => (
                      <div key={d.label} className="pt-3">
                        <div className="text-xs text-muted-foreground">{d.label}</div>
                        <div className="text-sm font-medium mt-0.5">{d.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <EmiCalculator defaultPrice={p.price} />
        </div>
      </section>
    </SiteLayout>
  );
}
