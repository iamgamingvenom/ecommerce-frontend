import Link from "next/link";
import { ArrowRight, Search, ChevronDown } from "lucide-react";
import { api } from "@/lib/api";
import ProductTile from "@/components/ProductTile";

export default async function HomePage() {
  const [products, categories, settings] = await Promise.all([
    api.getProducts().catch(() => []),
    api.getCategories().catch(() => []),
    api.getSettings().catch(() => ({} as Record<string, string>)),
  ]);
  const heroProducts = products.slice(0, 2);
  const weeklyProducts = products.slice(0, 8);
  const collectionProducts = products.slice(0, 3);

  return (
    <div>
      <section className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 py-10 items-end">
        {/* Left Column: Categories, Search, Hero Text */}
        <div className="flex flex-col h-full justify-between gap-12">
          {/* Categories & Search */}
          <div className="space-y-6">
            <div className="flex flex-col gap-2 text-sm tracking-wide2 font-medium">
              {categories.map((c) => (
                <Link key={c.id} href={`/products?category=${c.id}`} className="hover:opacity-60 uppercase">
                  {c.name}
                </Link>
              ))}
            </div>
            
            <div className="relative max-w-xs">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-stone rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Hero Text */}
          <div>
            <h1 className="font-display text-6xl sm:text-7xl leading-[0.9] mb-4">
              NEW
              <br />
              COLLECTION
            </h1>
            <p className="text-sm text-muted mb-8">Summer 2024</p>
            <Link
              href="/products"
              className="btn border border-line bg-transparent hover:bg-stone text-xs tracking-wide2 uppercase w-max"
            >
              Go To Shop <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-[500px]">
          <div className="bg-stone h-full flex flex-col items-center justify-center text-muted relative overflow-hidden">
            {settings.hero_image_1 ? (
              <img src={settings.hero_image_1} alt="Hero 1" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Hero Image 1</span>
            )}
          </div>
          <div className="bg-stone h-full flex flex-col items-center justify-center text-muted relative overflow-hidden">
            {settings.hero_image_2 ? (
              <img src={settings.hero_image_2} alt="Hero 2" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Hero Image 2</span>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-display text-4xl">
            NEW THIS WEEK <span className="text-sm font-sans text-muted align-top relative -top-3">({products.length})</span>
          </h2>
          <Link href="/products" className="text-sm underline hover:opacity-60 transition-opacity">
            See All
          </Link>
        </div>

        {weeklyProducts.length === 0 ? (
          <p className="text-sm text-muted pb-20">
            No products yet. Add some from the admin page to see them here.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-20">
            {weeklyProducts.map((p) => (
              <ProductTile key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* XIV COLLECTIONS 23-24 SECTION */}
      <section className="py-24 border-t border-line">
        <h2 className="font-display text-5xl md:text-6xl mb-12">
          XIV<br />COLLECTIONS<br />23-24
        </h2>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex items-center gap-6 text-sm font-medium uppercase tracking-wide">
            <button className="text-ink underline underline-offset-4">All</button>
            <button className="text-muted hover:text-ink transition-colors">Men</button>
            <button className="text-muted hover:text-ink transition-colors">Women</button>
            <button className="text-muted hover:text-ink transition-colors">Kid</button>
          </div>
          
          <div className="flex items-center gap-8 text-xs font-medium tracking-wide">
            <button className="flex items-center gap-2 hover:opacity-60">
              Filters [0]
            </button>
            <button className="flex items-center gap-2 hover:opacity-60">
              Sort by <br/><span className="text-muted">Low to High</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {collectionProducts.map((p) => (
            <ProductTile key={`col-${p.id}`} product={p} />
          ))}
        </div>

        <div className="flex justify-center">
          <button className="flex flex-col items-center text-xs text-muted hover:text-ink transition-colors group">
            More
            <ChevronDown size={16} className="mt-1 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* OUR APPROACH TO FASHION DESIGN */}
      <section className="py-24 border-t border-line">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-lg md:text-xl font-medium tracking-wide mb-6">OUR APPROACH TO FASHION DESIGN</h2>
          <p className="text-sm md:text-base text-muted leading-relaxed">
            at elegant vogue , we blend creativity with craftsmanship to create fashion that transcends trends and stands the test of time each design is meticulously crafted, ensuring the highest quality exquisite finish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[600px]">
          {/* Tall Image Left */}
          <div className="md:col-span-4 bg-stone relative h-full flex items-center justify-center text-muted overflow-hidden">
            {settings.collage_image_1 ? (
              <img src={settings.collage_image_1} alt="Collage 1" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Image 1</span>
            )}
          </div>
          
          {/* Medium Center */}
          <div className="md:col-span-4 bg-stone relative h-full mt-12 mb-12 md:mt-24 md:mb-0 flex items-center justify-center text-muted overflow-hidden">
            {settings.collage_image_2 ? (
              <img src={settings.collage_image_2} alt="Collage 2" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Image 2</span>
            )}
          </div>
          
          {/* Stacked Right */}
          <div className="md:col-span-4 grid grid-rows-2 gap-4 h-full">
            <div className="bg-stone relative h-full flex items-center justify-center text-muted overflow-hidden">
              {settings.collage_image_3 ? (
                <img src={settings.collage_image_3} alt="Collage 3" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Image 3</span>
              )}
            </div>
            <div className="bg-stone relative h-full w-4/5 ml-auto mt-4 flex items-center justify-center text-muted overflow-hidden">
              {settings.collage_image_4 ? (
                <img src={settings.collage_image_4} alt="Collage 4" className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-medium uppercase tracking-widest border border-muted/30 px-4 py-2 rounded-full relative z-10">Image 4</span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
