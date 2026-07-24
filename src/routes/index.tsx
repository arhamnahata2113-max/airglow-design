import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Award, ShieldCheck, Zap, Clock, Star, Snowflake, Wrench, Building2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { brands, products, services, testimonials, faqs } from "@/data/site";
import { EnquiryDialog } from "@/components/EnquiryDialog";
import { EmiCalculator } from "@/components/EmiCalculator";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FusionAirCon — Premium AC Dealer, Installation & AMC | Daikin, Mitsubishi, LG, Voltas" },
      { name: "description", content: "India's premium multi-brand AC dealer. Best prices on Daikin, Mitsubishi, LG, Voltas, Blue Star. Expert installation, AMC plans, commercial HVAC. 40,000+ homes cooled." },
      { property: "og:title", content: "FusionAirCon — Premium AC Dealer & HVAC Experts" },
      { property: "og:description", content: "Best prices on 9+ AC brands, expert installation, AMC & commercial HVAC solutions." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "FusionAirCon Cooling",
        image: "/favicon.ico",
        telephone: "+91-99998-88877",
        priceRange: "₹₹",
        address: { "@type": "PostalAddress", streetAddress: "12 Green Park", addressLocality: "New Delhi", postalCode: "110016", addressCountry: "IN" },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "2340" },
      }),
    }],
  }),
  component: Home,
});

function Home() {
  const [enquiry, setEnquiry] = useState(false);
  return (
    <SiteLayout>
      <EnquiryDialog open={enquiry} onOpenChange={setEnquiry} title="Get Best Price" />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:32px_32px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              Trusted by 40,000+ homes across India
            </div>
            <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02]">
              Cooling, <span className="gradient-text">engineered</span> for the way you live.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Premium ACs from 9 world-class brands. Expert installation. Honest pricing. Comprehensive AMC. One partner for every cooling need — home to enterprise.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setEnquiry(true)} className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[image:var(--gradient-brand)] text-white glow-ring hover:opacity-95 transition">
                Get Best Price <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </button>
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold glass hover:bg-white/10 transition">
                Browse Products
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { k: "40K+", v: "Homes Cooled" },
                { k: "600+", v: "Commercial Sites" },
                { k: "4.9★", v: "Google Rating" },
                { k: "17 yrs", v: "Experience" },
              ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="glass rounded-2xl p-4">
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{s.k}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Authorized dealer</div>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">9 world-class brands, one trusted partner</h2>
          </div>
          <Link to="/brands" className="hidden md:inline-flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">
            All brands <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {brands.slice(0, 10).map((b, i) => (
            <motion.div key={b.slug} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} className="card-3d glass rounded-2xl p-5 text-center cursor-pointer">
              <div className="h-10 grid place-items-center">
                <div className="text-base font-bold tracking-tight" style={{ color: b.color }}>{b.name}</div>
              </div>
              <div className="text-[11px] text-muted-foreground mt-2 line-clamp-1">{b.tagline}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { Icon: Award, t: "Authorized Dealer", d: "Direct factory pricing, genuine products, full manufacturer warranty." },
            { Icon: Zap, t: "Same-Day Install", d: "In-stock models installed within 24 hours in metros. Zero delay." },
            { Icon: ShieldCheck, t: "6-Month Warranty", d: "On workmanship, in addition to the brand warranty on the unit." },
            { Icon: Clock, t: "2-Hr AMC Response", d: "Priority dispatch for AMC customers, 24×7 emergency support." },
          ].map(({ Icon, t, d }, i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card-3d glass rounded-2xl p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--gradient-brand)] glow-ring">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div className="mt-4 font-semibold">{t}</div>
              <div className="text-sm text-muted-foreground mt-1">{d}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Bestsellers</div>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Handpicked ACs, at our best price</h2>
          </div>
          <Link to="/products" className="text-sm text-primary hover:gap-2 inline-flex items-center gap-1">
            View all <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.slice(0, 6).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card-3d glass rounded-2xl p-5 group">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 grid place-items-center overflow-hidden">
                <Snowflake className="h-16 w-16 text-primary/40 group-hover:scale-110 group-hover:rotate-45 transition-transform duration-700" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.brand}</div>
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.stars}★ {p.inverter ? "Inverter" : ""}</div>
              </div>
              <div className="mt-2 font-semibold line-clamp-1">{p.name}</div>
              <div className="text-xs text-muted-foreground">{p.tonnage} Ton · {p.type}</div>
              <div className="mt-3 flex items-baseline gap-2">
                <div className="text-xl font-bold gradient-text">₹{p.price.toLocaleString("en-IN")}</div>
                <div className="text-xs text-muted-foreground line-through">₹{p.mrp.toLocaleString("en-IN")}</div>
              </div>
              <Link to="/products/$id" params={{ id: p.id }} className="mt-4 inline-flex w-full items-center justify-center gap-1 px-4 py-2 rounded-lg text-sm font-medium glass hover:bg-white/10 transition">
                View details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Services</div>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Everything after "buy", handled.</h2>
          <p className="text-muted-foreground mt-3">From load calculation to lifetime maintenance — one accountable team.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card-3d glass rounded-2xl p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 border border-primary/20">
                <Wrench className="h-5 w-5 text-primary" />
              </div>
              <div className="mt-4 font-semibold text-lg">{s.title}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* COMMERCIAL BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full glass">
                <Building2 className="h-3.5 w-3.5" /> Commercial HVAC
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold">From a 5-ton office to 900 TR chiller plants.</h2>
              <p className="mt-3 text-muted-foreground">VRF/VRV design, ducted systems, cassette AC, BMS integration, energy audits — delivered by our commercial engineering team.</p>
              <Link to="/commercial" className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[image:var(--gradient-brand)] text-white hover:opacity-95">
                Explore commercial <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Marriott Hotels", "Infosys Bangalore", "Phoenix Malls", "Apollo Hospitals"].map((c) => (
                <div key={c} className="glass rounded-xl p-4 text-sm font-medium">{c}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EMI + TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-14 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Financing</div>
          <h2 className="text-3xl font-bold mt-2">No-cost EMI in seconds</h2>
          <p className="text-muted-foreground mt-3 mb-6">Slide to price your AC. HDFC, ICICI, Bajaj Finserv, Axis and all major cards supported.</p>
          <EmiCalculator />
        </div>
        <div className="lg:col-span-3">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Loved by customers</div>
          <h2 className="text-3xl font-bold mt-2">2,340 reviews · 4.9 average</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {testimonials.slice(0, 4).map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5">
                <div className="flex gap-0.5">{Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-primary text-primary" />)}</div>
                <p className="mt-3 text-sm">"{t.quote}"</p>
                <div className="mt-3 text-xs text-muted-foreground">{t.name} · {t.role}, {t.city}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">FAQ</div>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Answers, before you ask.</h2>
        </div>
        <div className="mt-8 space-y-3">
          {faqs.slice(0, 4).map((f, i) => (
            <details key={i} className="glass rounded-2xl p-5 group">
              <summary className="cursor-pointer font-medium flex justify-between items-center list-none">
                {f.q}
                <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/faq" className="text-sm text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">All FAQs <ChevronRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 hero-bg opacity-60" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to feel the difference?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Get a personalized quote in 15 minutes. Free site visit within 24 hours.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => setEnquiry(true)} className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-[image:var(--gradient-brand)] text-white glow-ring">Get Best Price</button>
              <Link to="/contact" className="px-6 py-3.5 rounded-xl text-sm font-semibold glass hover:bg-white/10">Book Free Site Visit</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
