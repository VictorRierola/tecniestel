"use client";
import { useState } from "react";
import type { Product } from "@/content/products";
import { ProductCard } from "./ProductCard";

/** Listado con filtro por categoría. Se activa al añadir productos. */
export function Catalog({ products, categories }: { products: Product[]; categories: { slug: string; title: string }[] }) {
  const [category, setCategory] = useState("");
  const used = categories.filter((c) => products.some((p) => p.category === c.slug));
  const shown = category ? products.filter((p) => p.category === category) : products;
  return (
    <>
      <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
        {[{ slug: "", title: "Todos" }, ...used].map((c) => (
          <button key={c.slug} type="button" aria-pressed={category === c.slug} onClick={() => setCategory(c.slug)} className="min-h-11 rounded-placa border-[1.5px] border-hormigon px-4 font-normal transition-colors hover:border-carbon aria-pressed:border-carbon aria-pressed:bg-carbon aria-pressed:text-white">{c.title}</button>
        ))}
      </div>
      <p role="status" className="mt-6 text-acero">{shown.length} {shown.length === 1 ? "producto" : "productos"}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">{shown.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}</ul>
    </>
  );
}
