import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useSeo } from "@/lib/useSeo";
import { getPosts, urlFor, type PostListItem } from "@/lib/sanity";

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Blog() {
  const [posts, setPosts] = useState<PostListItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useSeo({
    title: "Blog — QA & Quality Engineering Insights | Yathar Test",
    description:
      "Practical articles on test automation, performance testing and building quality into the software development lifecycle.",
    ogDescription: "Insights on automation, performance and quality engineering.",
  });

  useEffect(() => {
    let active = true;
    getPosts()
      .then((data) => active && setPosts(data))
      .catch((e) => {
        console.error(e);
        if (active) setError("We couldn't load the articles right now. Please try again later.");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
          <div className="mx-auto max-w-7xl px-6 pt-20 pb-12">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">Blog</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl font-semibold tracking-tight max-w-3xl">
              Insights on quality engineering.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
              Field notes on automation, performance and shipping software your users can trust.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24">
          {error && (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
              <p className="text-destructive font-medium">{error}</p>
            </div>
          )}

          {!error && posts === null && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-border overflow-hidden">
                  <div className="aspect-[16/10] animate-pulse bg-muted" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                    <div className="h-5 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!error && posts !== null && posts.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <h2 className="font-display text-xl font-semibold">No articles yet</h2>
              <p className="mt-2 text-muted-foreground">Check back soon — new posts are on the way.</p>
            </div>
          )}

          {!error && posts !== null && posts.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    {post.mainImage?.asset ? (
                      <img
                        src={urlFor(post.mainImage).width(800).height(500).fit("crop").auto("format").url()}
                        alt={post.mainImage.alt ?? post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{ background: "var(--gradient-primary)" }}
                      />
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {post.categories?.slice(0, 2).map((c) => (
                        <span
                          key={c._id}
                          className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-soft text-primary"
                        >
                          {c.title}
                        </span>
                      ))}
                    </div>
                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-primary font-medium">
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
