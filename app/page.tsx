import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./components/brand";
import { categories, getProducts, productHref } from "./lib/catalogue";
import { selectedWork } from "./lib/studio";
import styles from "./home.module.css";

export default function Home() {
  const availableAssets = getProducts("assets").filter(product => product.status === "available");
  const featuredAssets = availableAssets.filter(product => product.featured);
  const featuredSelection = featuredAssets.length ? featuredAssets : availableAssets;
  const featuredCollection = featuredSelection[0]?.collection;
  const assetSelection = featuredSelection.filter(product => !featuredCollection || product.collection === featuredCollection).slice(0, 3);
  const heroProduct = assetSelection.find(product => product.media.some(media => media.kind === "image"));
  const heroImage = heroProduct?.media.find(media => media.kind === "image");

  return (
    <main id="main" className={styles.home}>
      <section className={`page-container ${styles.hero}`} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className="eyebrow">INDEPENDENT CREATIVE TECHNOLOGY STUDIO</p>
          <h1 id="home-title">Digital products.<br/><em>Original worlds.</em></h1>
          <p className={styles.heroText}>Explore 3D assets, creative technology, games and entertainment from Summit Sight. Find the right building blocks for your own work, then discover ours.</p>
          <div className={styles.actions}>
            <Link href="/catalogue" className="button button-light">Explore the catalogue <Arrow/></Link>
            <Link href="/contact?service=custom-product" className="text-link">Request a custom product <Arrow diagonal/></Link>
          </div>
        </div>
        {heroProduct && heroImage ? (
          <Link href={productHref(heroProduct)} className={styles.heroShowcase}>
            <div className={styles.heroImage}>
              <Image src={heroImage.src} alt={heroImage.alt} fill preload sizes="(max-width:900px) 90vw, 48vw"/>
            </div>
            <div className={styles.showcaseCaption}>
              <div><p className="eyebrow">{heroProduct.collection || "FEATURED ASSET"}</p><p>{heroProduct.title}</p></div>
              <span className={styles.circleArrow}><Arrow diagonal/></span>
            </div>
          </Link>
        ) : (
          <Link href="/crown-of-ashes" className={styles.heroShowcase}>
            <div className={styles.heroImage}>
              <Image src="/media/web009d-f008/f008-hero-sky.webp" alt="The Floating Academy beneath the blue planet of Sapphire Reach" fill preload sizes="(max-width:900px) 90vw, 48vw"/>
            </div>
            <div className={styles.showcaseCaption}>
              <div><p className="eyebrow">DEVELOPMENT STILL</p><p>Crown of Ashes · The Floating Academy</p></div>
              <span className={styles.circleArrow}><Arrow diagonal/></span>
            </div>
          </Link>
        )}
      </section>

      <section id="explore" className={`page-container ${styles.areas}`} aria-labelledby="area-title">
        <div className={styles.areaHeading}>
          <h2 id="area-title">Explore by category</h2>
          <Link href="/catalogue" className="text-link">View all products <Arrow/></Link>
        </div>
        <div className={styles.areaGrid}>
          {categories.map(category => {
            const availableCount = getProducts(category.id).filter(product => product.status === "available").length;
            const href = category.id === "studios" ? "/studios" : `/catalogue/${category.id}`;
            const detail = availableCount ? `${availableCount} ${availableCount === 1 ? "product" : "products"} available` : category.id === "studios" ? "Listen & explore" : "Explore this area";
            return (
              <Link key={category.id} href={href} className={styles.areaCard}>
                <div><h3>{category.title}</h3><span className={styles.areaArrow}><Arrow diagonal/></span></div>
                <p>{category.description}</p>
                <span className={styles.areaDetail}>{detail}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {assetSelection.length > 0 && (
        <section className={`page-container ${styles.section}`} aria-labelledby="asset-title">
          <div className={styles.sectionHeading}>
            <div><p className="eyebrow">SUMMIT SIGHT ASSETS</p><h2 id="asset-title">{featuredCollection || "Featured assets"}</h2><p>Explore the collection, compare specifications and find the right resources for your project.</p></div>
            <Link href="/catalogue/assets" className="text-link">Explore all assets <Arrow/></Link>
          </div>
          <div className={styles.productGrid}>
            {assetSelection.map(product => {
              const image = product.media.find(media => media.kind === "image");
              return (
                <article key={product.slug} className={styles.productCard}>
                  <Link href={productHref(product)} className={styles.productDetailLink}>
                    {image && <div className={styles.productImage}><Image src={image.src} alt={image.alt} fill sizes="(max-width:680px) 90vw, (max-width:900px) 44vw, 29vw"/></div>}
                    <div className={styles.productCopy}>
                      <h3>{product.title}</h3>
                      <span className={styles.productView}>View product <Arrow diagonal/></span>
                    </div>
                  </Link>
                  {product.purchase && <div className={styles.productPurchase}>
                    {product.price ? <span>{product.price.text}</span> : <span>See marketplace pricing</span>}
                    <a href={product.purchase.href} target="_blank" rel="noreferrer" aria-label={`${product.purchase.label}: ${product.title} (opens in a new tab)`} className={styles.purchaseLink}>{product.purchase.label} <Arrow diagonal/></a>
                  </div>}
                </article>
              );
            })}
          </div>
        </section>
      )}

      <section id="selected-work" className={styles.worlds} aria-labelledby="worlds-title">
        <div className="page-container">
          <div className={styles.sectionHeading}>
            <div><p className="eyebrow">THE CREATIVE STUDIO</p><h2 id="worlds-title">Beyond the <em>catalogue.</em></h2><p>Worlds in development, cinematic studies and original recordings from the studio.</p></div>
            <Link href="/work" className="text-link">Explore the portfolio <Arrow/></Link>
          </div>
          <div className={styles.workGrid}>
            {selectedWork.map(work => (
              <article key={work.title} className={styles.workCard}>
                <Link href={work.href} className={styles.workLink}>
                  <div className={styles.workImage}><Image src={work.image} alt={work.alt} fill sizes="(max-width:680px) 90vw, (max-width:900px) 44vw, 29vw"/><span>{work.status}</span></div>
                  <div className={styles.workCopy}><p className="eyebrow">{work.category}</p><h3>{work.title}</h3><p>{work.copy}</p><span className={styles.productView}>{work.action}<Arrow diagonal/></span></div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`page-container ${styles.studioLinks}`} aria-label="More from Summit Sight">
        <article className={styles.studioFeature}>
          <div className={styles.studioFeatureImage}><Image src="/media/about-material-study.webp" alt="An original AI-generated study of glass, brushed metal and warm light" fill sizes="(max-width:680px) 90vw, 40vw"/></div>
          <div className={styles.studioFeatureCopy}><p className="eyebrow">BEYOND THE FRAME</p><h2>Curiosity shapes the work.</h2><p>Selected creative studies exploring form, movement and the possibilities of digital production.</p><Link href="/research" className="text-link">Explore research <Arrow diagonal/></Link></div>
        </article>
        <article id="flagship" className={styles.vestaryn}>
          <p className="eyebrow">VESTARYN / IN DEVELOPMENT</p>
          <h2>Continuity for the idea.</h2>
          <p>Vestaryn explores how creative production can carry its context from an initial conversation to a considered result.</p>
          <Link href="/vestaryn" className="text-link">Discover Vestaryn <Arrow diagonal/></Link>
        </article>
      </section>

      <section className={`page-container ${styles.customRequest}`} aria-labelledby="custom-title">
        <div><p className="eyebrow">CUSTOM PRODUCTS &amp; CREATIVE PROJECTS</p><h2 id="custom-title">Need something <em>specific?</em></h2><p>Tell us what you need, your intended use and any technical requirements. Prepare a project inquiry to review and send when you are ready.</p></div>
        <Link href="/contact?service=custom-product" className="button button-light">Start an inquiry <Arrow/></Link>
      </section>
    </main>
  );
}
