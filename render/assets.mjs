// Convierte los renders en las imágenes que usa la web (src/assets).
import sharp from "sharp"; import { existsSync } from "node:fs";
for (const s of ["pasillo","escalera","plano","mapa","emergencia","industria","medida","hogar"]) for (const [m,n] of [["day","luz"],["night","oscuridad"]]) {
  const f = [`out/${s}_${m}.png`,`out/${s}_${m}_lo.png`].find(existsSync);
  if (f) await sharp(f).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(`../src/assets/${s}-${n}.jpg`);
}
// Imagen para redes sociales
await sharp("../src/assets/pasillo-oscuridad.jpg").resize(1200, 630, { fit: "cover", position: "right" }).jpeg({ quality: 86 }).toFile("../src/app/opengraph-image.jpg");
