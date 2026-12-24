import type { Metadata } from "next";
import { CatalogueIndex } from "../components/catalogue-pages";

export const metadata: Metadata = {
  title: "Product catalogue",
  description: "Discover Summit Sight digital assets, creative tools, games and Studios work.",
  alternates: { canonical: "/catalogue" },
};

export default function Page() {
  return <CatalogueIndex/>;
}
