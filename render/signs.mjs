// Dibuja las señales de las escenas: versión con luz (day) y máscara de emisión (glow).
import sharp from "sharp";
const DAY = { G: "#00784a", L: "#eef3d2", K: "#161b1a", R: "#b3261e", Y: "#f0b400", W: "#8fa39a" };
const GLOW = { G: "#050505", L: "#ffffff", K: "#000000", R: "#000000", Y: "#000000", W: "#5a5a5a" };
const man = (c) => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">
<circle cx="63" cy="15" r="8.5" fill="${c}" stroke="none"/><path d="M57 31 47 54" stroke-width="14"/>
<path d="M58 31 72 43 84 35M55 30 38 33 30 46" stroke-width="7"/>
<path d="M48 55 65 64 62 86M46 55 37 73 17 78" stroke-width="9.5"/></g>`;
const arrow = (c) => `<path d="M8 50H78M50 18 84 50 50 82" fill="none" stroke="${c}" stroke-width="16"/>`;
const T = (x, y, s, t, c, a = "start", w = 600) => `<text x="${x}" y="${y}" font-family="Bahnschrift, Arial" font-weight="${w}" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`;
const exit = (p, flip, rot = 0) => `<rect width="200" height="100" fill="${p.G}"/><rect x="2.5" y="2.5" width="195" height="95" fill="none" stroke="${p.L}" stroke-width="1.6"/>
<g transform="${flip ? "translate(200 0) scale(-1 1)" : ""}"><rect x="16" y="10" width="72" height="80" fill="${p.L}"/><g transform="translate(20 14) scale(.74)">${man(p.G)}</g><g transform="translate(106 13) scale(.76) rotate(${rot} 50 50) translate(${rot ? 4 : 0} 0)">${arrow(p.L)}</g></g>`;
const plan = (p) => `<rect width="420" height="297" fill="${p.L}"/><rect width="420" height="34" fill="${p.G}"/>${T(14, 23, 17, "Plano de evacuación", p.L)}${T(406, 23, 13, "Planta 2", p.L, "end")}
<g fill="none" stroke="${p.K}" stroke-width="5"><path d="M24 54H396V214H24Z"/></g>
<g fill="none" stroke="${p.K}" stroke-width="2.6"><path d="M24 116H70M92 116H160M182 116H250M272 116H330M352 116H396M116 54V116M206 54V116M300 54V116M24 154H84M106 154H190M212 154H290M312 154H396M148 154V214M250 154V214M340 154V214"/></g>
<g stroke="${p.K}" stroke-width="1.4"><path d="M344 160V210M352 160V210M360 160V210M368 160V210M376 160V210M384 160V210"/></g>
<g fill="none" stroke="${p.G}" stroke-width="7" stroke-linejoin="round"><path d="M80 96V135H366V150M227 180V135M172 96V135"/><path d="M80 135H40"/></g>
<path d="M30 135 46 124V146ZM366 166 355 148H377Z" fill="${p.G}"/><circle cx="227" cy="184" r="8" fill="${p.R}"/>
<g fill="${p.R}"><rect x="126" y="121" width="9" height="9"/><rect x="258" y="121" width="9" height="9"/><rect x="318" y="140" width="9" height="9"/></g>
<g><rect x="24" y="232" width="18" height="18" fill="${p.G}"/><rect x="24" y="260" width="18" height="18" fill="${p.R}"/><circle cx="173" cy="241" r="8" fill="${p.R}"/><path d="M164 269H184" stroke="${p.G}" stroke-width="7"/>
${T(52, 246, 12, "Salida", p.K)}${T(52, 274, 12, "Extintor", p.K)}${T(192, 246, 12, "Usted está aquí", p.K)}${T(192, 274, 12, "Recorrido", p.K)}</g><g stroke="${p.K}" stroke-width="2" fill="none"><circle cx="372" cy="256" r="18"/><path d="M372 244V268M365 251 372 244 379 251"/></g>`;
const mapa = (p) => { let s = `<rect width="480" height="270" fill="${p.L}"/>`;
  const f = (x, y, n) => `<g transform="translate(${x} ${y})" fill="none" stroke="${p.K}" stroke-width="3.4" stroke-linejoin="round"><path d="M0 34 90 0 220 34 130 72Z"/><g stroke-width="1.8"><path d="M45 17 175 53M90 0 90 0M40 45 130 11M85 58 175 23"/></g><path d="M28 34 118 58 198 34" stroke="${p.G}" stroke-width="5"/><path d="M0 34V40L130 78 220 40V34"/></g>${T(x - 34, y + 46, 26, n, p.G)}`;
  s += f(60, 172, "0") + f(60, 114, "1") + f(60, 56, "2") + f(60, 2, "3");
  s += `<path d="M308 24V246" stroke="${p.K}" stroke-width="1.5"/>`;
  ["3  Dirección", "2  Oficinas", "1  Salas", "0  Acceso"].forEach((t, i) => (s += T(328, 62 + i * 46, 19, t, p.K) + `<path d="M328 ${74 + i * 46}H452" stroke="${p.K}" stroke-width="1"/>`));
  return s + `<rect x="328" y="222" width="24" height="24" fill="${p.G}"/>` + T(362, 240, 15, "Salida", p.K); };
const ext = (p) => `<rect width="100" height="100" fill="${p.R}"/><g fill="${p.L}"><rect x="36" y="34" width="24" height="52" rx="7"/><rect x="43" y="22" width="10" height="12"/><path d="M34 16H62V23H34Z"/></g><path d="M40 27C22 30 24 46 25 62" fill="none" stroke="${p.L}" stroke-width="5"/><path d="M72 84C64 70 78 64 74 48 88 58 88 76 80 84Z" fill="${p.L}"/>`;
const defs = {
  exitR: [200, 100, (p) => exit(p, false)], exitL: [200, 100, (p) => exit(p, true)], exitD: [200, 100, (p) => exit(p, false, 90)], exitU: [200, 100, (p) => exit(p, false, -90)], plan: [420, 297, plan], mapa: [480, 270, mapa], ext: [100, 100, ext],
  down: [100, 100, (p) => `<rect width="100" height="100" fill="${p.G}"/><g transform="rotate(90 50 50) translate(4 0)">${arrow(p.L)}</g>`],
  floor2: [100, 100, (p) => T(50, 88, 110, "2", p.L, "middle", 700)],
  aisle: [200, 100, (p) => `<rect width="200" height="100" fill="${p.G}"/><rect x="10" y="10" width="80" height="80" fill="${p.L}"/>${T(50, 72, 60, "A4", p.G, "middle", 700)}<g transform="translate(106 13) scale(.76)">${arrow(p.L)}</g>`],
  sala: [240, 100, (p) => `<rect width="240" height="100" fill="${p.L}"/><rect width="14" height="100" fill="${p.G}"/>${T(34, 46, 34, "Sala 04", p.K, "start", 700)}${T(34, 76, 20, "Reuniones", p.K)}`],
  muelle: [160, 100, (p) => `<rect width="160" height="100" fill="${p.K}"/><rect x="5" y="5" width="150" height="90" fill="none" stroke="${p.L}" stroke-width="3"/>${T(80, 46, 28, "Muelle", p.L, "middle")}${T(80, 84, 40, "B", p.L, "middle", 700)}`],
  dir: [320, 100, (p) => `<rect width="320" height="100" fill="${p.G}"/><g transform="translate(12 14) scale(.72)"><g transform="translate(100 0) scale(-1 1)">${arrow(p.L)}</g></g>${T(104, 48, 30, "Laboratorio", p.L, "start", 700)}${T(104, 78, 20, "Planta 2, ala norte", p.L)}`],
  punto: [100, 100, (p) => `<rect width="100" height="100" fill="${p.G}"/><g fill="none" stroke="${p.L}" stroke-width="7" stroke-linecap="round"><path d="M50 40V60M42 82 50 60 58 82M40 47H60"/><path d="M8 8 26 26M92 8 74 26M8 92 26 74M92 92 74 74" stroke-width="6"/><path d="M28 14V28H14M72 14V28H86M28 86V72H14M72 86V72H86" stroke-width="5"/></g><circle cx="50" cy="28" r="7" fill="${p.L}"/>`],
  num: [140, 100, (p) => `<rect width="140" height="100" fill="${p.K}"/>${T(70, 78, 80, "24", p.L, "middle", 700)}`],
  luna: [200, 200, (p) => `<circle cx="100" cy="100" r="96" fill="${p.L}"/><g fill="${p.W}"><circle cx="66" cy="72" r="20"/><circle cx="128" cy="58" r="11"/><circle cx="118" cy="122" r="27"/><circle cx="62" cy="136" r="12"/><circle cx="156" cy="104" r="8"/><circle cx="92" cy="166" r="9"/></g>`],
};
for (const [n, [w, h, f]] of Object.entries(defs)) for (const [k, p] of [["day", DAY], ["glow", GLOW]])
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 6}" height="${h * 6}">${f(p)}</svg>`)).png().toFile(`tex/${n}_${k}.png`);
await sharp({ create: { width: 1500, height: 900, channels: 3, background: "#444" } }).composite(await Promise.all(["exitU", "plan", "mapa", "ext", "down", "aisle", "sala", "muelle", "dir", "punto", "luna", "exitD"].map(async (n, i) => ({ input: await sharp(`tex/${n}_day.png`).resize(350, 280, { fit: "inside" }).toBuffer(), left: 10 + (i % 4) * 370, top: 10 + Math.floor(i / 4) * 300 })))).png().toFile("out/_signs.png");
