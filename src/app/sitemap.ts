import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/soluciones", ...solutions.map((s) => `/soluciones/${s.slug}`), ...(products.length ? ["/productos"] : []), ...products.map((p) => `/productos/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
