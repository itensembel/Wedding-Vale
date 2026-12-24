import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentPages, getContentPage } from "@/content/pages";
import { getPosts } from "@/lib/blog";
import { contentPageSchema, pageMeta, type Crumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageView } from "@/components/seo/PageView";

export const dynamicParams = false;
export const revalidate = 3600;

type Params = { params: Promise<{ slug: string[] }> };

export const generateStaticParams = () => contentPages.map((p) => ({ slug: p.path.split("/") }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = getContentPage((await params).slug.join("/"));
  return page ? pageMeta({ title: page.title, description: page.description, path: `/${page.path}` }) : {};
}

export default async function Page({ params }: Params) {
  const page = getContentPage((await params).slug.join("/"));
  if (!page) notFound();

  const parent = getContentPage(page.path.split("/").slice(0, -1).join("/"));
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    ...(parent ? [{ name: parent.name, path: `/${parent.path}` }] : []),
    { name: page.name, path: `/${page.path}` },
  ];

  const published = page.reading?.length ? await getPosts() : [];
  const posts = (page.reading ?? []).flatMap((slug) => published.find((p) => p.slug === slug) ?? []);

  return (
    <>
      <PageView page={page} crumbs={crumbs} posts={posts} />
      <JsonLd data={contentPageSchema(page, crumbs)} />
    </>
  );
}
