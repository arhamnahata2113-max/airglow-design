import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { products, brands } from "@/data/site";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Snowflake, ArrowRight, GitCompare, X } from "lucide-react";
import { EnquiryDialog } from "@/components/EnquiryDialog";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "AC Products — Search, Compare & Buy at Best Price | FusionAircon" },
      { name: "description", content: "Browse 100+ AC models across Daikin, Mitsubishi, LG, Voltas, Blue Star, Carrier, Hitachi, Panasonic, Samsung. Filter by tonnage, star rating, type. Best price guaranteed." },
      { property: "og:title", content: "AC Products Catalog — 9 Brands, Best Prices" },
      { property: "og:description", content: "Search, filter, and compare ACs by tonnage, brand, star rating, and type." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

function Products() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState<string>("");
  const [tonnage, setTonnage] = useState<string>("");
  const [stars, setStars] = useState<string>("");
  const [compare, setCompare] = useState<string[]>([]);
  const [enquiry, setEnquiry] = useState<{ open: boolean; name?: string }>({ open: false });

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q.toLowerCase()) && !p.brand.toLowerCase().includes(q.toLowerCase())) return false;
      if (brand && p.brandSlug !== brand) return false;
      if (tonnage && String(p.tonnage) !== tonnage) return false;
      if (stars && String(p.stars) !== stars) return false;
      return true;
    });
  }, [q, brand, tonnage, stars]);

  function toggleCompare(id: string) {
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));
  }

  const compareItems = products.filter((p) => compare.includes(p.id));

  return (
    <SiteLayout>
      <EnquiryDialog open={enquiry.open} onOpenChange={(v) => setEnquiry({ open: v })} productName={enquiry.name} />

      <section className="relative">
        <div className="absolute inset-0 hero-bg" />
        <div className="relative mx-auto max-w-7xl px-4 py-14">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Catalog</div>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">All ACs, honestly priced.</h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">Search across 9 brands. Filter by tonnage, star rating, and type. Compare up to 3 models side by side.</p>

          <div className="mt-8 glass rounded-2xl p-4 grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or brand..." className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
            </div>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-primary">
              <option value="">All brands</option>
              {brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
            </select>
            <select value={tonnage} onChange={(e) => setTonnage(e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-primary">
              <option value="">All tonnage</option>
              <option value="1">1 Ton</option>
              <option value="1.5">1.5 Ton</option>
              <option value="2">2 Ton</option>
              <option value="3">3 Ton</option>
            </select>
            <select value={stars} onChange={(e) => setStars(e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm outline-none focus:border-primary">
              <option value="">All stars</option>
              <option value="3">3-Star</option>
              <option value="4">4-Star</option>
              <option value="5">5-Star</option>
            </select>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Showing {filtered.length} of {products.length} models
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.04 }} className="card-3d glass rounded-2xl p-5 group relative">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 grid place-items-center overflow-hidden">
                <Snowflake className="h-16 w-16 text-primary/40 group-hover:scale-110 group-hover:rotate-45 transition-transform duration-700" />
              </div>
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.brand}</div>
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.tonnage}T</div>
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.stars}★</div>
                <div className="text-[10px] px-2 py-0.5 rounded-full glass font-medium">{p.type}</div>
              </div>
              <div className="mt-2 font-semibold line-clamp-1">{p.name}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <div className="text-xl font-bold gradient-text">₹{p.price.toLocaleString("en-IN")}</div>
                <div className="text-xs text-muted-foreground line-through">₹{p.mrp.toLocaleString("en-IN")}</div>
              </div>
              <div className="mt-4 grid grid-cols-[1fr_auto_auto] gap-2">
                <button onClick={() => setEnquiry({ open: true, name: p.name })} className="px-3 py-2 rounded-lg text-xs font-semibold bg-[image:var(--gradient-brand)] text-white">Get Best Price</button>
                <Link to="/products/$id" params={{ id: p.id }} className="px-3 py-2 rounded-lg text-xs font-medium glass hover:bg-white/10">Details</Link>
                <button onClick={() => toggleCompare(p.id)} title="Compare" className={`px-2 py-2 rounded-lg text-xs font-medium glass ${compare.includes(p.id) ? "bg-primary/20 border-primary/40" : "hover:bg-white/10"}`}>
                  <GitCompare className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">No products match your filters.</div>
        )}
      </section>

      {/* Comparison tray */}
      {compare.length > 0 && (
        <div className="fixed bottom-4 left-4 right-24 z-40 glass-strong rounded-2xl p-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Compare ({compare.length}/3)</div>
            <button onClick={() => setCompare([])} className="text-xs text-muted-foreground hover:text-foreground">Clear</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {compareItems.map((p) => (
              <div key={p.id} className="relative glass rounded-xl p-3">
                <button onClick={() => toggleCompare(p.id)} className="absolute top-1 right-1 grid h-6 w-6 place-items-center rounded-md hover:bg-white/10"><X className="h-3 w-3" /></button>
                <div className="text-[10px] text-muted-foreground">{p.brand}</div>
                <div className="text-xs font-semibold line-clamp-1">{p.name}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{p.tonnage}T · {p.stars}★ · {p.type}</div>
                <div className="text-sm font-bold gradient-text mt-1">₹{p.price.toLocaleString("en-IN")}</div>
                <div className="text-[10px] text-muted-foreground mt-1 line-clamp-2">{p.features.join(" · ")}</div>
              </div>
            ))}
            {Array.from({ length: 3 - compare.length }).map((_, i) => (
              <div key={i} className="rounded-xl border-2 border-dashed border-white/10 grid place-items-center text-xs text-muted-foreground min-h-[100px]">Add a product</div>
            ))}
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
