import { useEffect } from "react";

type SeoOptions = {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  image?: string;
  canonical?: string;
  jsonLd?: Record<string, unknown>;
};

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

const JSON_LD_ID = "route-json-ld";

export function useSeo({
  title,
  description,
  ogTitle,
  ogDescription,
  ogType = "website",
  image,
  canonical,
  jsonLd,
}: SeoOptions) {
  useEffect(() => {
    document.title = title;
    if (description) setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", ogTitle ?? title);
    if (ogDescription ?? description)
      setMeta(
        'meta[property="og:description"]',
        "property",
        "og:description",
        (ogDescription ?? description)!,
      );
    setMeta('meta[property="og:type"]', "property", "og:type", ogType);
    if (image) {
      setMeta('meta[property="og:image"]', "property", "og:image", image);
      setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);
    }

    // Canonical
    const href = canonical ?? window.location.origin + window.location.pathname;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = href;
    setMeta('meta[property="og:url"]', "property", "og:url", href);

    // JSON-LD (route-scoped, cleaned up on unmount)
    const existing = document.getElementById(JSON_LD_ID);
    if (existing) existing.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = JSON_LD_ID;
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById(JSON_LD_ID);
      if (node) node.remove();
    };
  }, [title, description, ogTitle, ogDescription, ogType, image, canonical, jsonLd]);
}
