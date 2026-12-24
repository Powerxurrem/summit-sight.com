"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CatalogueCard } from "./catalogue-card";
import { getCategory, productHref, productId, productStatus, type Product } from "../lib/catalogue";
import styles from "./catalogue.module.css";

const PAGE_SIZE = 12;
const MAX_COMPARE = 3;

function unique(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function matchesSearch(product: Product, search: string) {
  const terms = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const searchable = [product.title, product.subtitle, product.description, product.collection, getCategory(product.category)?.title, ...(product.tags ?? []), ...(product.formats ?? []), ...(product.compatibility ?? []), ...(product.features ?? [])].join(" ").toLocaleLowerCase();
  return terms.every(term => searchable.includes(term));
}

export function CatalogueBrowser({ items }: { items: Product[] }) {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("");
  const [availability, setAvailability] = useState("");
  const [format, setFormat] = useState("");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const comparisonHeading = useRef<HTMLHeadingElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  const collections = useMemo(() => unique(items.flatMap(item => item.collection ? [item.collection] : [])), [items]);
  const formats = useMemo(() => unique(items.flatMap(item => item.formats ?? [])), [items]);
  const statuses = useMemo(() => unique(items.map(item => item.status)), [items]);
  const comparable = items.filter(item => item.status === "available");
  const active = query || collection || availability || format || sort !== "featured";

  const results = useMemo(() => {
    const filtered = items.filter(product => matchesSearch(product, query) && (!collection || product.collection === collection) && (!availability || product.status === availability) && (!format || product.formats?.includes(format)));
    if (sort === "name-az") return filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "name-za") return filtered.sort((a, b) => b.title.localeCompare(a.title));
    return filtered.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [items, query, collection, availability, format, sort]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const displayed = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const compared = selected.flatMap(id => {
    const product = comparable.find(item => productId(item) === id);
    return product ? [product] : [];
  });

  function reset() {
    setQuery(""); setCollection(""); setAvailability(""); setFormat(""); setSort("featured"); setPage(1);
  }

  function toggleCompare(id: string) {
    const next = selected.includes(id) ? selected.filter(value => value !== id) : [...selected, id].slice(0, MAX_COMPARE);
    setSelected(next);
    if (next.length < 2) setShowComparison(false);
  }

  function openComparison() {
    setShowComparison(true);
    requestAnimationFrame(() => { comparisonHeading.current?.focus(); });
  }

  function changePage(next: number) {
    setPage(next);
    resultsHeading.current?.focus();
  }

  return (
    <section className={styles.browser} aria-label="Browse catalogue products">
      <div className={styles.filters}>
        <label className={styles.searchLabel}><span>Search products</span><input type="search" value={query} placeholder="Name, collection, format…" onChange={event => { setQuery(event.target.value); setPage(1); }}/></label>
        {collections.length > 1 && <label><span>Collection</span><select value={collection} onChange={event => { setCollection(event.target.value); setPage(1); }}><option value="">All collections</option>{collections.map(value => <option key={value}>{value}</option>)}</select></label>}
        {formats.length > 0 && <label><span>Format</span><select value={format} onChange={event => { setFormat(event.target.value); setPage(1); }}><option value="">All formats</option>{formats.map(value => <option key={value}>{value}</option>)}</select></label>}
        {statuses.length > 1 && <label><span>Availability</span><select value={availability} onChange={event => { setAvailability(event.target.value); setPage(1); }}><option value="">All entries</option>{statuses.map(value => <option key={value} value={value}>{value === "available" ? "On marketplace" : value === "showcase" ? "Public showcases" : "Unavailable"}</option>)}</select></label>}
        <label><span>Sort by</span><select value={sort} onChange={event => { setSort(event.target.value); setPage(1); }}><option value="featured">Featured</option><option value="name-az">Name A–Z</option><option value="name-za">Name Z–A</option></select></label>
      </div>
      <div className={styles.resultHead}>
        <h2 tabIndex={-1} ref={resultsHeading} aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"}</h2>
        {!!active && <button className={styles.quietButton} type="button" onClick={reset}>Clear filters</button>}
      </div>
      {comparable.length > 1 && <div className={styles.compareBar}>
        <div><span className={styles.compareLabel}>Compare products</span><span className={styles.compareCount} aria-live="polite">{compared.length} of {MAX_COMPARE} selected</span></div>
        <div className={styles.compareActions}>
          {compared.length > 0 && <button type="button" className={styles.quietButton} onClick={() => {setSelected([]); setShowComparison(false);}}>Clear</button>}
          <button type="button" className={styles.secondaryButton} disabled={compared.length < 2} onClick={openComparison}>View comparison</button>
        </div>
      </div>}
      {showComparison && compared.length >= 2 && <Comparison products={compared} headingRef={comparisonHeading} close={() => setShowComparison(false)} remove={toggleCompare}/>}
      {displayed.length ? <div className={styles.productGrid}>{displayed.map(product => {
        const id = productId(product);
        const checked = selected.includes(id);
        const compareButton = comparable.length > 1 && product.status === "available" ? <label className={styles.checkbox}><input type="checkbox" checked={checked} disabled={!checked && selected.length >= MAX_COMPARE} onChange={() => toggleCompare(id)}/><span>Compare<span className={styles.srOnly}> {product.title}</span></span></label> : undefined;
        return <CatalogueCard key={id} product={product} compare={compareButton}/>;
      })}</div> : <div className={styles.noResults}><h3>No matching products.</h3><p>Try a different search or clear the current filters.</p><button className={styles.secondaryButton} type="button" onClick={reset}>Clear filters</button></div>}
      {totalPages > 1 && <nav aria-label="Catalogue pages" className={styles.pagination}><button type="button" className={styles.secondaryButton} disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>Previous</button><span>Page {currentPage} of {totalPages}</span><button type="button" className={styles.secondaryButton} disabled={currentPage === totalPages} onClick={() => changePage(currentPage + 1)}>Next</button></nav>}
    </section>
  );
}

function Comparison({ products, headingRef, close, remove }: { products: Product[]; headingRef: React.RefObject<HTMLHeadingElement | null>; close: () => void; remove: (id: string) => void }) {
  const specNames = unique(products.flatMap(product => product.facts?.map(fact => fact.label) ?? []));
  const rows = [
    { label: "Collection", value: (product: Product) => product.collection ?? "—" },
    { label: "Availability", value: (product: Product) => productStatus(product) },
    { label: "Price", value: (product: Product) => product.price?.text ?? "See marketplace" },
    { label: "Compatibility", value: (product: Product) => product.compatibility?.join(", ") || "See listing" },
    { label: "Version", value: (product: Product) => product.version ?? "See listing" },
    ...specNames.map(label => ({ label, value: (product: Product) => product.facts?.find(fact => fact.label === label)?.value ?? "See listing" })),
  ];
  return <section className={styles.comparison} aria-labelledby="comparison-heading">
    <div className={styles.comparisonHead}><h3 id="comparison-heading" tabIndex={-1} ref={headingRef}>Product comparison</h3><button type="button" className={styles.quietButton} onClick={close}>Close comparison</button></div>
    <p className={styles.mobileComparisonHint}>Swipe or scroll horizontally to compare each product.</p>
    <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Scrollable product comparison table"><table data-columns={products.length}><caption className={styles.srOnly}>Compare the selected published products.</caption><thead><tr><th scope="col">Product</th>{products.map(product => <th scope="col" key={productId(product)}><Link href={productHref(product)}>{product.title}</Link><button type="button" className={styles.quietButton} onClick={() => remove(productId(product))}>Remove<span className={styles.srOnly}> {product.title}</span></button></th>)}</tr></thead><tbody>
      {rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{products.map(product => <td key={productId(product)}>{row.value(product)}</td>)}</tr>)}
      <tr><th scope="row">Purchase</th>{products.map(product => <td key={productId(product)}>{product.purchase ? <a className={styles.inlineLink} href={product.purchase.href}>{product.purchase.label}</a> : "—"}</td>)}</tr>
    </tbody></table></div>
    <p className={styles.compareNote}>Confirm current pricing, supported formats and licensing on each marketplace listing before purchasing.</p>
  </section>;
}
