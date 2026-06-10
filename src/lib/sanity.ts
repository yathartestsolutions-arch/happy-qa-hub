import { createClient, type ClientConfig } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

const config: ClientConfig = {
  projectId: "64ngjme8",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
};

export const sanityClient = createClient(config);

const builder = imageUrlBuilder(sanityClient);

type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0];

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type SanityImage = {
  asset?: { _ref: string; _type: string };
  alt?: string;
};

export type Category = {
  _id: string;
  title: string;
  slug: string;
};

export type Author = {
  name: string;
  slug?: string;
  image?: SanityImage;
  bio?: string;
};

export type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: SanityImage;
  publishedAt?: string;
  author?: Pick<Author, "name" | "image">;
  categories?: Category[];
};

export type Post = PostListItem & {
  body?: PortableTextBlock[];
  author?: Author;
  seoTitle?: string;
  seoDescription?: string;
};

const postListFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage,
  publishedAt,
  "author": author->{ name, image },
  "categories": categories[]->{ _id, title, "slug": slug.current }
`;

export async function getPosts(): Promise<PostListItem[]> {
  return sanityClient.fetch(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {${postListFields}}`,
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      ${postListFields},
      body,
      seoTitle,
      seoDescription,
      "author": author->{ name, "slug": slug.current, image, bio }
    }`,
    { slug },
  );
}
