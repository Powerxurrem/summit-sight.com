import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "../../../components/catalogue-pages";
import { getProduct, productHref, products } from "../../../lib/catalogue";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return products.map(product => ({ category: product.category, slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();
  const image = product.media.find(media => media.kind === "image");
  return {
    title: product.title, description: product.description,
    alternates: { canonical: productHref(product) },
    openGraph: { type: "website", title: product.title, description: product.description, url: productHref(product), images: image ? [{ url: image.src, alt: image.alt, width: image.width, height: image.height }] : undefined },
  };
}

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();
  return <ProductPage product={product}/>;
}
