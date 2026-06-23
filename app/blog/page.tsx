import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  slug: string;
  gradient: string;
}

const POSTS: Post[] = [
  {
    id: 1,
    title: "The Art of Capsule Wardrobes",
    excerpt: "Learn how to build a highly versatile and timeless wardrobe using just 15 core essentials that never go out of style.",
    date: "June 18, 2026",
    author: "Kofi Mensah",
    readTime: "5 min read",
    slug: "capsule-wardrobe",
    gradient: "from-zinc-950 via-zinc-800 to-zinc-950",
  },
  {
    id: 2,
    title: "Spintex to Osu: Accra Street Style Guide",
    excerpt: "An exploration of modern African street culture and how urban design influences fashion trends in Accra's biggest hubs.",
    date: "June 12, 2026",
    author: "Ama Serwaa",
    readTime: "7 min read",
    slug: "accra-street-style",
    gradient: "from-neutral-900 via-stone-700 to-neutral-900",
  },
  {
    id: 3,
    title: "Sustainable Fabrics: Why Organic Cotton Matters",
    excerpt: "We dive deep into why organic cotton and Tencel fibers are better for your skin, the community, and the global environment.",
    date: "May 28, 2026",
    author: "Kojo Addo",
    readTime: "4 min read",
    slug: "sustainable-fabrics",
    gradient: "from-zinc-900 via-neutral-800 to-zinc-950",
  },
];

export default function BlogPage() {
  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">THE BLOG</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Insights on fashion, design, and culture</p>
      </header>

      {/* Grid of articles */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POSTS.map((post) => (
          <article 
            key={post.id} 
            className="border border-line rounded overflow-hidden bg-paper flex flex-col justify-between hover:shadow-md transition-shadow group"
          >
            {/* Visual Cover Header */}
            <div className={`h-40 bg-gradient-to-br ${post.gradient} flex items-center justify-center p-6 text-center select-none`}>
              <span className="font-display text-white text-xl tracking-wider uppercase leading-none opacity-80 group-hover:scale-105 transition-transform">
                {post.title.split(" ").slice(0, 3).join(" ")}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                {/* Meta details */}
                <div className="flex items-center gap-3 text-[10px] text-muted uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={10} /> {post.author}
                  </span>
                </div>
                <h2 className="font-medium text-base text-ink group-hover:underline leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs text-muted leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-line/30 text-[10px] uppercase font-bold tracking-wider">
                <span className="text-muted">{post.readTime}</span>
                <span className="text-ink flex items-center gap-1 cursor-pointer hover:opacity-70">
                  Read Article <ArrowRight size={10} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
