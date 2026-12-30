import sharp from "sharp";
const [out, w, ...f] = process.argv.slice(2);
const W = +w, m = await Promise.all(f.map(async (p) => ({ b: await sharp(p).resize(W).toBuffer({ resolveWithObject: true }) })));
const H = Math.max(...m.map((x) => x.b.info.height)), c = 2;
await sharp({ create: { width: W * c, height: H * Math.ceil(m.length / c), channels: 3, background: "#000" } }).composite(m.map((x, i) => ({ input: x.b.data, left: (i % c) * W, top: Math.floor(i / c) * H }))).png().toFile(out);
