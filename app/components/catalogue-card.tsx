import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./brand";
import { getCategory, productHref, productStatus, type Product } from "../lib/catalogue";
import styles from "./catalogue.module.css";

export function CatalogueCard({ product, compare }: { product: Product; compare?: React.ReactNode }) {
  const media = product.media.find(item => item.kind === "image" || item.poster);
  const cover = media?.kind === "video" ? media.poster : media?.src;

  return (
    <article className={styles.card}>
      <Link href={productHref(product)} className={styles.cardMedia} aria-label={`View ${product.title}`}>
        {cover && media ? <Image src={cover} alt={media.alt} fill sizes="(max-width:620px) 90vw, (max-width:1000px) 44vw, 29vw" className={styles.coverImage}/> : <div className={styles.textCover}><span>{product.collection ?? "Summit Sight"}</span><strong>{product.subtitle ?? product.title}</strong></div>}
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardTopline}><span>{product.collection ?? getCategory(product.category)?.title}</span><span className={product.status === "available" ? styles.available : styles.status}>{product.status === "available" ? "On marketplace" : productStatus(product)}</span></div>
        <h3><Link href={productHref(product)}>{product.title}</Link></h3>
        <p>{product.description}</p>
        {product.formats?.length ? <div className={styles.chips}>{product.formats.map(item => <span key={item}>{item}</span>)}</div> : null}
        <div className={styles.cardBottom}>
          <div className={styles.cardMeta}>{product.status === "available" ? product.price?.text ?? "See marketplace price" : product.subtitle ?? "Public showcase"}</div>
          <Link className={styles.cardDetails} href={productHref(product)} aria-label={`Details for ${product.title}`}>Details <Arrow /></Link>
        </div>
        {product.status === "available" && product.purchase && <a className={styles.cardPurchase} href={product.purchase.href}>{product.purchase.label}<Arrow diagonal/></a>}
        {compare ? <div className={styles.cardCompare}>{compare}</div> : null}
      </div>
    </article>
  );
}
