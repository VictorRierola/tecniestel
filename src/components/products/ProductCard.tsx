import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";
import { getSolution } from "@/content/solutions";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <Link href={`/productos/${product.slug}`} className="group block">
      <div className="reticula relative aspect-square overflow-hidden rounded-placa bg-muro text-acero">
        {image && <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-contain p-6 transition-transform duration-500 group-hover:scale-105" />}
      </div>
      <p className="mt-4 text-sm text-acero">Ref. {product.reference}</p>
      <h3 className="text-xl">{product.name}</h3>
      <p className="text-[0.95rem] text-acero">{getSolution(product.category)?.title}</p>
    </Link>
  );
}
