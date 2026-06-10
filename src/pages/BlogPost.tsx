import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RichText } from "@/components/blog/RichText";
import { useSeo } from "@/lib/useSeo";
import { getPostBySlug, urlFor, type Post } from "@/lib/sanity";

const SITE_URL = "https://happy-qa-hub.lovable.app";

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type Status = "loading" | "ready" | "not-found" | "error";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;
    setStatus("loading");
    if (!slug) {
      setStatus("not-found");
      return;
    }
    getPostBySlug(slug)
      .then((data) => {
        if (!active) return;
        if (!data) {
          setStatus("not-found");
        } else {
          setPost(data);
          setStatus("ready");
        }
      })
      .catch((e) => {
        console.error(e);
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const canonical = `${SITE_URL}/blog/${slug ?? ""}`;
  const heroImage = post?.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).fit("crop").auto("format").url()
    : undefined;

  useSeo({
    title: post
      ? post.seoTitle ?? `${post.title} | Yathar Test`
      : status === "not-found"
        ? "Article not found | Yathar Test"
        : "Blog | Yathar Test",
    description: post?.seoDescription ?? post?.excerpt,
    ogType: "article",
    image: heroImage,
    canonical,
    jsonLd: post
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.seoDescription ?? post.excerpt,
          image: heroImage ? [heroImage] : undefined,
          datePublished: post.publishedAt,
          author: post.author?.name
            ? { "@type": "Person", name: post.author.name }
            : undefined,
          publisher: {
            "@type": "Organization",
            name: "Yathar Test",
            logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-512.png` },
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        }
      : undefined,
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-6 pt-16 pb-24">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          {status === "loading" && (
            <div className="mt-10 space-y-6">
              <div className="h-4 w-28 animate-pulse rounded bg-muted" />
              <div className="h-12 w-full animate-pulse rounded bg-muted" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />
              <div className="aspect-[16/9] animate-pulse rounded-2xl bg-muted" />
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-4 w-full animate-pulse rounded bg-muted" />
                ))}
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="mt-16 rounded-2xl border border-destructive/30 bg-destructive/5 p-10 text-center">
              <h1 className="font-display text-2xl font-semibold text-destructive">
                Something went wrong
              </h1>
              <p className="mt-2 text-muted-foreground">
                We couldn't load this article. Please try again later.
              </p>
            </div>
          )}

          {status === "not-found" && (
            <div className="mt-16 rounded-2xl border border-border bg-card p-10 text-center">
              <h1 className="font-display text-2xl font-semibold">Article not found</h1>
              <p className="mt-2 text-muted-foreground">
                The article you're looking for doesn't exist or may have been moved.
              </p>
              <Link
                to="/blog"
                className="mt-6 inline-flex h-11 items-center px-5 rounded-full bg-foreground text-background font-medium"
              >
                Browse all articles
              </Link>
            </div>
          )}

          {status === "ready" && post && (
            <>
              <header className="mt-8">
                <div className="flex flex-wrap items-center gap-2">
                  {post.categories?.map((c) => (
                    <span
                      key={c._id}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-soft text-primary"
                    >
                      {c.title}
                    </span>
                  ))}
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                  {post.title}
                </h1>
                {post.excerpt && (
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                )}
                <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                  {post.author?.image?.asset && (
                    <img
                      src={urlFor(post.author.image).width(72).height(72).fit("crop").url()}
                      alt={post.author.name}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  )}
                  {post.author?.name && (
                    <span className="font-medium text-foreground">{post.author.name}</span>
                  )}
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" />
                    {formatDate(post.publishedAt)}
                  </span>
                </div>
              </header>

              {heroImage && (
                <img
                  src={heroImage}
                  alt={post.mainImage?.alt ?? post.title}
                  className="mt-10 w-full rounded-2xl border border-border"
                />
              )}

              <div className="mt-10">
                {post.body ? (
                  <RichText value={post.body} />
                ) : (
                  <p className="text-muted-foreground">This article has no content yet.</p>
                )}
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
