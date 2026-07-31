import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { blogPosts } from "@/data/site";
import { Clock, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: "Post not found" }] };
    return {
      meta: [
        { title: `${p.title} | FusionAircon Blog` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${p.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          datePublished: p.date,
          author: { "@type": "Organization", name: "FusionAircon" },
        }),
      }],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-primary">← Back to blog</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => <div className="p-8">Error: {error.message}</div>,
  component: Post,
});

function Post() {
  const { post: p } = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-8">
        <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
        <div className="mt-6 text-[10px] uppercase tracking-widest text-primary font-semibold">{p.category}</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight leading-tight">{p.title}</h1>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{p.date}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.readTime}</span>
        </div>
        <div className="mt-8 aspect-[16/9] rounded-2xl" style={{ background: `linear-gradient(120deg, oklch(0.32 0.20 250), oklch(0.15 0.04 260))` }} />
        <div className="mt-8 prose prose-invert max-w-none space-y-5 text-[15px] leading-relaxed text-muted-foreground">
          <p className="text-lg text-foreground">{p.excerpt}</p>
          <p>Every HVAC decision comes down to three variables: capacity, efficiency, and lifecycle cost. Get those right and everything else — comfort, electricity bills, maintenance headaches — falls into place.</p>
          <p>In this piece, we'll walk through the framework our engineers use during customer consultations. It's the same one we use when we spec ACs for our own homes.</p>
          <h2 className="text-2xl font-bold text-foreground mt-8">The load calculation nobody does</h2>
          <p>Most retailers ask two questions: room size and budget. That's a shortcut that costs customers 20-30% every summer. A proper load calc factors in ceiling height, sun exposure, insulation quality, occupancy, and appliance heat load.</p>
          <p>Skipping this step is why so many Indian homes end up with an underpowered AC that runs 24/7 or an oversized unit that short-cycles and wears out compressors early.</p>
          <h2 className="text-2xl font-bold text-foreground mt-8">The 5-year cost truth</h2>
          <p>Sticker price is 40% of the total cost of ownership. The other 60% is electricity, gas top-ups, filter service, and eventual repairs. An inverter AC that costs ₹10,000 more upfront routinely saves ₹35,000+ over 5 years in a metro with heavy summer use.</p>
          <p>Our recommendation matrix weighs both — and we'll always show you the math before you commit.</p>
          <div className="mt-10 glass rounded-2xl p-6 not-prose">
            <div className="text-sm font-semibold text-foreground">Need help picking the right AC?</div>
            <p className="mt-2 text-sm text-muted-foreground">Our engineers do free load calculations for any Indian home. Takes 10 minutes on a call.</p>
            <Link to="/contact" className="mt-4 inline-flex px-4 py-2 rounded-lg text-sm font-semibold bg-[image:var(--gradient-brand)] text-white">Get a free consultation</Link>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
