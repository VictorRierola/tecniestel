// Versión estática de demostración para GitHub Pages (carpeta «out»).
//   npm run demo                 la genera
//   npm run demo -- --publicar   la genera y la sube a la rama gh-pages
import { execFileSync } from "node:child_process";
import { globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const run = (cmd, args, options) => execFileSync(cmd, args, { stdio: "inherit", ...options });
const read = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

run(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  env: { ...process.env, NEXT_PUBLIC_DEMO: "true", NEXT_PUBLIC_INDEXABLE: "false", NEXT_PUBLIC_SITE_URL: "https://victorrierola.github.io/tecniestel" },
});
// Next añade dos veces la subcarpeta en la imagen para redes
for (const file of globSync("out/**/*.html")) writeFileSync(file, readFileSync(file, "utf8").replaceAll("/tecniestel/tecniestel/", "/tecniestel/"));
writeFileSync("out/.nojekyll", ""); // sin esto, GitHub Pages ignora la carpeta _next

if (process.argv.includes("--publicar")) {
  const remote = read("remote", "get-url", "origin");
  const user = ["-c", `user.name=${read("config", "user.name")}`, "-c", `user.email=${read("config", "user.email")}`];
  const gitDir = mkdtempSync(join(tmpdir(), "tecniestel-demo-"));
  const git = (...args) => run("git", ["--git-dir", gitDir, "--work-tree", "out", ...user, ...args]);
  git("init", "-q", "-b", "gh-pages");
  git("-c", "core.autocrlf=false", "add", "-A", "-f");
  git("commit", "-q", "-m", "Demostración");
  git("push", "-f", remote, "gh-pages"); // la rama solo contiene la última versión generada
  rmSync(gitDir, { recursive: true, force: true });
}
