"use client";

import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getAllProducts, getCategories } from "../lib/products";

export default function HomePage() {
  const allProducts = useMemo(() => getAllProducts(), []);
  const categories = useMemo(() => getCategories(), []);
  const [active, setActive] = useState("All");

  const visible =
    active === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === active);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div className="hero-eyebrow">Curated gifts, wrapped and ready</div>
          <h1>Gifts chosen with the same care you'd put in yourself.</h1>
          <p>
            {allProducts.length}+ pieces sorted by occasion, from a first
            birthday to a fortieth anniversary. Every order ships gift-ready.
          </p>
          <a href="#shop" className="btn">
            Browse the shop
          </a>
        </div>
      </section>

      <div className="wrap" id="shop">
        <div className="category-rail">
          <button
            className={`category-pill ${active === "All" ? "active" : ""}`}
            onClick={() => setActive("All")}
          >
            All gifts
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className={`category-pill ${active === c ? "active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="section-title">
          <h2>{active === "All" ? "Every gift" : active}</h2>
          <span className="count-label">{visible.length} items</span>
        </div>

        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}
