import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";

export default async function AboutPage() {
  const settings = await api.getSettings().catch(() => ({} as Record<string, string>));
  const aboutText = settings.about_text;

  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">ABOUT US</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Cool Click Design Co.</p>
      </header>

      <section className="space-y-6 text-sm text-ink leading-relaxed">
        {aboutText ? (
          aboutText.split("\n").filter(para => para.trim() !== "").map((para, i) => (
            <p key={i} className={i === 0 ? "text-base font-medium" : ""}>
              {para}
            </p>
          ))
        ) : (
          <>
            <p className="text-base font-medium">
              At Cool Click, we believe that style is a reflection of identity. We curate and craft premium garments, footwear, and accessories that bridge the gap between contemporary design and timeless elegance.
            </p>
            <p>
              Founded in Accra, Ghana, our vision has always been to offer a unique aesthetic that highlights minimalism, high-quality materials, and exceptional tailoring. Every single piece in our catalog is selected with meticulous attention to detail.
            </p>
          </>
        )}
      </section>

      <div className="border-t border-line my-10" />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
        <div className="space-y-3">
          <h2 className="font-display text-xl uppercase">Our Philosophy</h2>
          <p className="text-muted leading-relaxed">
            We reject the disposable nature of fast fashion. Our designs focus on durability and structural beauty, allowing you to build a versatile wardrobe that outlasts seasonal trends.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-xl uppercase">Craftsmanship First</h2>
          <p className="text-muted leading-relaxed">
            We partner with manufacturers who prioritize fair labor practices, sustainable textile sourcing, and precision engineering. This ensures your apparel fits beautifully and lasts for years.
          </p>
        </div>
      </section>

      <div className="border-t border-line my-10" />

      <section className="bg-stone/20 p-8 rounded border border-line space-y-6 text-center flex flex-col items-center">
        <h2 className="font-display text-2xl uppercase">Explore the Collection</h2>
        <p className="text-xs text-muted max-w-md uppercase tracking-wider">
          Discover our latest drops of apparel, footwear, and essential accessories.
        </p>
        <Link href="/products" className="btn-primary text-xs uppercase tracking-wide flex items-center gap-2">
          View Shop <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}
