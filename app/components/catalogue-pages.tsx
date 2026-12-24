import Link from "next/link";
import { Arrow } from "./brand";
import { CatalogueBrowser } from "./catalogue-browser";
import { CatalogueCard } from "./catalogue-card";
import { CatalogueGallery } from "./catalogue-gallery";
import { categories, getCategory, getProducts, getRelatedProducts, inquiryHref, productHref, productStatus, type CatalogueCategory, type Product, type ProductLink } from "../lib/catalogue";
import styles from "./catalogue.module.css";

function ProductLinkView({ link, className }: { link: ProductLink; className?: string }) {
  if (link.href.startsWith("/")) return <Link href={link.href} className={className}>{link.label} <Arrow/></Link>;
  return <a href={link.href} className={className}>{link.label} <Arrow diagonal/></a>;
}

export function CatalogueIndex({ category }: { category?: CatalogueCategory }) {
  const items = getProducts(category?.id);
  return (
    <main id="main" className={styles.main}>
      <section className={`${styles.intro} page-container`}>
        <div className={styles.introCopy}>
          <p className="eyebrow">{category ? "SUMMIT SIGHT / CATALOGUE" : "SUMMIT SIGHT / DISCOVERY"}</p>
          <h1>{category ? category.title : <>The <em>catalogue.</em></>}</h1>
          <p>{category ? category.description : "Explore digital assets, creative tools, original games and the worlds of Summit Sight Studios."}</p>
        </div>
        <div className={styles.introSide}><span>Looking for something specific?</span><Link className={styles.inlineLink} href={inquiryHref(category?.id)}>Request a custom product <Arrow diagonal/></Link></div>
      </section>
      <div className="page-container">
        <nav className={styles.categoryNav} aria-label="Catalogue categories">
          <Link className={styles.categoryTab} href="/catalogue" aria-current={!category ? "page" : undefined}>All <span>{getProducts().length}</span></Link>
          {categories.map(item => <Link key={item.id} className={styles.categoryTab} href={`/catalogue/${item.id}`} aria-current={category?.id === item.id ? "page" : undefined}>{item.title} <span>{getProducts(item.id).length}</span></Link>)}
        </nav>
        {items.length > 0 ? <CatalogueBrowser key={category?.id ?? "all"} items={items}/> : <section className={styles.emptyCategory}>
          <p className="eyebrow">{category?.title}</p>
          <h2>{category?.emptyTitle ?? "Explore the possibilities."}</h2>
          <p>{category?.emptyDescription ?? "No products are currently listed in this category."}</p>
          <div className={styles.emptyActions}><Link className={styles.primaryButton} href={inquiryHref(category?.id)}>Request a custom product <Arrow/></Link>{category?.id === "tools" && <Link className={styles.secondaryButton} href="/work">Explore visual studies <Arrow/></Link>}{category?.id === "games" && <Link className={styles.secondaryButton} href="/crown-of-ashes">Explore Crown of Ashes <Arrow/></Link>}<Link className={styles.inlineLink} href="/catalogue">Browse all entries <Arrow/></Link></div>
        </section>}
      </div>
      <CatalogueSupport category={category?.id}/>
    </main>
  );
}

export function CatalogueSupport({ category }: { category?: string }) {
  return <section className={`${styles.support} page-container`}>
    <div><p className="eyebrow">CUSTOM PRODUCTS</p><h2>Need something <em>different?</em></h2><p>Share your requirements, intended use and preferred deliverables. We can review your inquiry asynchronously.</p><Link className={styles.primaryButton} href={inquiryHref(category)}>Start an inquiry <Arrow/></Link></div>
    <div className={styles.faq}><h3>Frequently asked questions</h3>
      <details><summary>Where do I purchase listed products?</summary><p>Products available for purchase link directly to their marketplace listings. The marketplace handles the transaction.</p></details>
      <details><summary>Where can I check the price and licence?</summary><p>Check the individual marketplace listing for the current local price, applicable taxes, licence options, terms and included files.</p></details>
      <details><summary>Can I request a tailored product?</summary><p>Yes. Use the custom-product inquiry to describe your brief. Scope, feasibility, availability, pricing and delivery can then be discussed by email.</p></details>
    </div>
  </section>;
}

export function ProductPage({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const related = getRelatedProducts(product);
  const bundles = (product.bundleContents ?? []).flatMap(id => getProducts().filter(item => `${item.category}/${item.slug}` === id));
  const primaryLink = product.status === "available" ? product.purchase : product.preview;
  const supportLinks = [...(product.documentation ?? []), ...(product.licensing ? [product.licensing] : []), ...(product.downloads ?? []), ...(product.links ?? [])];
  if (product.preview && primaryLink !== product.preview) supportLinks.unshift(product.preview);
  return <main className={styles.main} id="main">
    <div className="page-container">
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/catalogue">Catalogue</Link><span aria-hidden="true">/</span><Link href={`/catalogue/${product.category}`}>{category?.title ?? product.category}</Link>{product.collection && <><span aria-hidden="true">/</span><span>{product.collection}</span></>}</nav>
      <div className={styles.productLayout}>
        <CatalogueGallery items={product.media} title={product.title}/>
        <div className={styles.productSummary}>
          <p className="eyebrow">{product.collection ?? category?.title ?? "Summit Sight"}</p>
          <h1>{product.title}</h1>
          {product.subtitle && !product.title.includes(product.subtitle) && <p className={styles.subtitle}>{product.subtitle}</p>}
          <span className={product.status === "available" ? styles.available : styles.status}>{product.status === "showcase" ? "Public showcase" : productStatus(product)}</span>
          <p className={styles.description}>{product.description}</p>
          {product.compatibility?.length ? <div className={styles.chips}>{product.compatibility.map(item => <span key={item}>{item}</span>)}</div> : null}
          {product.status === "available" && <div className={styles.priceBlock}><strong>{product.price?.text ?? "View marketplace price"}</strong><p>Check the marketplace for your local price, taxes and licence options.</p></div>}
          <div className={styles.productActions}>
            {primaryLink && <ProductLinkView link={primaryLink} className={styles.primaryButton}/>}
            <Link href={inquiryHref(product.category, product.title)} className={styles.secondaryButton}>{product.status === "available" ? "Ask about this product" : "Request related work"} <Arrow/></Link>
          </div>
          {product.status === "available" && <p className={styles.smallPrint}>Purchase, licensing and downloads are handled by the marketplace.</p>}
        </div>
      </div>
      <div className={styles.detailsLayout}>
        <section className={styles.features}><p className="eyebrow">PRODUCT OVERVIEW</p><h2>{product.status === "showcase" ? "Explore the work." : "What you’ll find."}</h2>{product.features?.length ? <ul>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul> : <p>{product.description}</p>}
          {supportLinks.length > 0 && <div className={styles.supportLinks}><h3>Resources</h3>{supportLinks.map(link => <ProductLinkView key={`${link.href}-${link.label}`} link={link} className={styles.inlineLink}/>)}</div>}
        </section>
        <section className={styles.specs}><h3>Details</h3><dl><div><dt>Category</dt><dd>{category?.title}</dd></div>{product.collection && <div><dt>Collection</dt><dd>{product.collection}</dd></div>}{product.version && <div><dt>Version</dt><dd>{product.version}</dd></div>}{product.compatibility?.length ? <div><dt>Compatibility / formats</dt><dd>{product.compatibility.join(", ")}</dd></div> : null}{product.facts?.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></section>
      </div>
      {!!product.faq?.length && <section className={styles.productFaq}><h2>Product questions</h2><div className={styles.faq}>{product.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>}
      {!!bundles.length && <section className={styles.related}><h2>Included in this bundle</h2><div className={styles.productGrid}>{bundles.map(item => <CatalogueCard key={productHref(item)} product={item}/>)}</div></section>}
      {!!related.length && <section className={styles.related}><div className={styles.relatedHead}><div><p className="eyebrow">KEEP EXPLORING</p><h2>{product.collection ?? "Related products"}</h2></div><Link href={`/catalogue/${product.category}`} className={styles.inlineLink}>Browse {category?.title} <Arrow/></Link></div><div className={styles.productGrid}>{related.map(item => <CatalogueCard key={productHref(item)} product={item}/>)}</div></section>}
    </div>
    <CatalogueSupport category={product.category}/>
  </main>;
}
