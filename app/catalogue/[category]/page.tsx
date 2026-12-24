import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogueIndex } from "../../components/catalogue-pages";
import { categories, getCategory } from "../../lib/catalogue";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map(category => ({ category: category.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) notFound();
  return { title: category.title, description: category.description, alternates: { canonical: `/catalogue/${category.id}` } };
}

export default async function Page({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  return <CatalogueIndex category={category}/>;
}
