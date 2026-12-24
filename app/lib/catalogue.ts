import { industrialProducts } from "./catalogue-data";

export type CatalogueCategory = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  inquiryLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
};

export type ProductMedia = {
  kind: "image" | "video";
  src: string;
  alt: string;
  width?: number;
  height?: number;
  poster?: string;
  captions?: string;
};

export type ProductLink = { label: string; href: string };

export type Product = {
  slug: string;
  category: string;
  collection?: string;
  type: "asset" | "tool" | "game" | "studio" | "project" | "bundle";
  status: "available" | "showcase" | "unavailable";
  title: string;
  subtitle?: string;
  description: string;
  media: ProductMedia[];
  featured?: boolean;
  features?: string[];
  formats?: string[];
  compatibility?: string[];
  version?: string;
  price?: { text: string };
  purchase?: ProductLink;
  preview?: ProductLink;
  documentation?: ProductLink[];
  licensing?: ProductLink;
  downloads?: ProductLink[];
  facts?: { label: string; value: string }[];
  links?: ProductLink[];
  tags?: string[];
  /** References use the complete `category/slug` identifier. */
  related?: string[];
  bundleContents?: string[];
  faq?: { question: string; answer: string }[];
};

export const categories: CatalogueCategory[] = [
  {
    id: "assets", title: "Assets", inquiryLabel: "3D assets & collections", tagline: "Build your world.",
    description: "3D models, modular collections and digital resources for creative production.",
    emptyTitle: "Explore digital asset possibilities.",
    emptyDescription: "No purchase listings are currently displayed in this category. For a specific asset request, use our custom-product inquiry.",
  },
  {
    id: "tools", title: "Tools", inquiryLabel: "Creative tools & software", tagline: "Make ideas interactive.",
    description: "Interactive applications, configurators and creative software.",
    emptyTitle: "Tools for the creative process.",
    emptyDescription: "There are no tools currently listed for purchase. Explore our interactive visual studies or describe a tool you would like to commission.",
  },
  {
    id: "games", title: "Games", inquiryLabel: "Games & interactive experiences", tagline: "Enter new worlds.",
    description: "Original playable experiences and game worlds from Summit Sight.",
    emptyTitle: "New worlds to explore.",
    emptyDescription: "There are no games currently listed for purchase. Discover the public world of Crown of Ashes as it takes shape.",
  },
  {
    id: "studios", title: "Studios", inquiryLabel: "Films, music & entertainment", tagline: "Experience the story.",
    description: "Original music, cinematic work and storytelling from Summit Sight Studios.",
  },
];

const studioProducts: Product[] = [
  {
    slug: "summit-sight-studios", category: "studios", collection: "Original music", type: "studio", status: "showcase",
    title: "Summit Sight Studios", subtitle: "Music & artists",
    description: "Discover the listening room, original recordings by LENA and ROOK, and the original soundtrack for Crown of Ashes.",
    media: [{ kind: "image", src: "/media/studios/artwork/lena-profile.png", alt: "LENA, a Summit Sight Studios artist" }],
    preview: { label: "Explore the listening room", href: "/studios" },
    features: ["LENA's debut album After Sunset", "Selected recordings by ROOK", "Original soundtracks"],
    tags: ["music", "recordings", "soundtrack"],
  },
  {
    slug: "crown-of-ashes", category: "studios", collection: "Original worlds", type: "project", status: "showcase",
    title: "Crown of Ashes", subtitle: "World development",
    description: "Discover the academy and landscapes of Crown of Ashes, a world taking shape through visual and architectural studies.",
    media: [{ kind: "image", src: "/media/web009d-f008/f008-hero.webp", alt: "Crown of Ashes academy in its landscape" }],
    preview: { label: "Explore Crown of Ashes", href: "/crown-of-ashes" },
    tags: ["world", "environment", "architecture"],
  },
  {
    slug: "cinematic-portfolio", category: "studios", collection: "Cinema", type: "studio", status: "showcase",
    title: "Cinematic portfolio", subtitle: "Motion & visual studies",
    description: "Explore the public cinematic portfolio, selected motion studies, atmospheric environments and interactive visual presentations.",
    media: [{ kind: "image", src: "/media/cinematic-studies/ignition-poster.webp", alt: "Still from the published Ignition cinematic study" }],
    preview: { label: "Explore the visual portfolio", href: "/work" },
    tags: ["film", "visual studies", "cinema"],
  },
];

export const products: Product[] = [...industrialProducts, ...studioProducts];

export function getCategory(id: string) {
  return categories.find(category => category.id === id);
}

export function getProducts(category?: string) {
  return category ? products.filter(product => product.category === category) : products;
}

export function getProduct(category: string, slug: string) {
  return products.find(product => product.category === category && product.slug === slug);
}

export function productId(product: Product) {
  return `${product.category}/${product.slug}`;
}

export function productHref(product: Product) {
  return `/catalogue/${productId(product)}`;
}

export function getRelatedProducts(product: Product) {
  const explicit = product.related ?? [];
  return products.filter(candidate => productId(candidate) !== productId(product) && (
    explicit.length ? explicit.includes(productId(candidate)) : !!product.collection && candidate.collection === product.collection
  )).slice(0, 4);
}

export function productStatus(product: Product) {
  const labels = { available: "Available on marketplace", showcase: "Explore", unavailable: "Unavailable" };
  return labels[product.status];
}

export function inquiryHref(category?: string, product?: string) {
  const query = new URLSearchParams({ service: category ?? "custom-product" });
  if (product) query.set("product", product);
  return `/contact?${query}`;
}
