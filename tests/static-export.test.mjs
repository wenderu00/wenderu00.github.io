import { before, test } from "node:test";
import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "out");
const indexHtml = path.join(outDir, "index.html");

let html = "";

function readCss() {
  const cssDir = path.join(outDir, "_next", "static");
  return readdirSync(cssDir, { recursive: true })
    .filter((f) => f.endsWith(".css"))
    .map((f) => readFileSync(path.join(cssDir, f), "utf8"))
    .join("\n");
}

before(() => {
  rmSync(outDir, { recursive: true, force: true });
  execSync("npm run build", { cwd: root, stdio: "inherit" });
  html = existsSync(indexHtml) ? readFileSync(indexHtml, "utf8") : "";
});

test("build generates a static site in out/", () => {
  assert.ok(existsSync(indexHtml), "out/index.html must exist");
  assert.match(html, /src="\/_next\/static\//, "assets must load from the site root");
});

test("page is in Brazilian Portuguese with the correct name", () => {
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.match(html, /<h1[^>]*>Márcio Wendell<\/h1>/);
  assert.doesNotMatch(html, /Wendel(?!l)/, "name must be spelled Wendell");
});

test("page has the three navigable sections", () => {
  for (const id of ["quem-sou", "o-que-faco", "trabalhos"]) {
    assert.match(html, new RegExp(`id="${id}"`), `section #${id}`);
    assert.match(html, new RegExp(`href="#${id}"`), `nav link to #${id}`);
  }
});

test("contact links are real", () => {
  assert.match(html, /href="mailto:marcio\.wendell\.contact@gmail\.com"[^>]*>E-mail</, "short e-mail button");
  assert.match(html, />marcio\.wendell\.contact@gmail\.com</, "full address shown as text");
  assert.match(html, /href="https:\/\/github\.com\/wenderu00"/);
  assert.doesNotMatch(html, /\[(SEU|LINK)/, "no design placeholders");
});

test("projects are listed", () => {
  for (const name of ["@mw/ui", "BioQuest", "XPomodoro", "The Galadur", "Semeadura de agentes", "Ônibus complementar de Jaboatão", "MW Algébrico"]) {
    assert.ok(html.includes(name), name);
  }
  assert.ok(!html.includes("RTS no navegador"), "RTS card is replaced by The Galadur");
  assert.ok(!html.includes("Phoenix LiveView"), "XPomodoro uses the public repo stack");
  for (const name of ["mutcli", "prova-cli", "SpatialDev"]) {
    assert.ok(!html.includes(name), `${name} was removed`);
  }
});

test("projects with public code link to it", () => {
  for (const href of [
    "https://github.com/wenderu00/XPomodoro",
    "https://xpomodoro.marciowendell.com.br/",
    "https://github.com/wenderu00/the-galadur",
    "https://galadur.marciowendell.com.br/",
    "https://github.com/wenderu00/requisitos-pipeline",
    "https://github.com/wenderu00/bdd-e2e-tester",
    "https://github.com/wenderu00/mwds",
    "https://github.com/wenderu00/mw-onibus-jaboatao",
    "https://onibus.marciowendell.com.br/",
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
});

test("stack is grouped", () => {
  for (const group of ["Front-end", "Back-end", "Qualidade", "Infra/CI"]) {
    assert.match(html, new RegExp(`>${group}<`), group);
  }
});

test("theme uses the MW channel yellow, not the old green", () => {
  const css = readCss().toLowerCase();
  assert.ok(css.includes("#ece41f"), "accent #ECE41F");
  assert.ok(!css.includes("#b8e86b"), "old green accent removed");
});

test("MW badge is the logo and the favicon", () => {
  assert.match(html, /aria-label="Márcio Wendell, início"/);
  assert.match(html, /<link rel="icon" href="\/icon\.svg/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/apple-icon\.png/);
  // O favicon.ico existe, mas é o MW, não o padrão do create-next-app.
  const favicon = path.join(outDir, "favicon.ico");
  assert.ok(existsSync(favicon), "favicon.ico for browsers that ask for it directly");
  const md5 = createHash("md5").update(readFileSync(favicon)).digest("hex");
  assert.notEqual(md5, "2be26fb5639bc7a24d9c816567b0de5f", "template favicon removed");
});

test("link preview image is exported with an absolute URL", () => {
  const match = html.match(/<meta property="og:image" content="(https:\/\/marciowendell\.com\.br\/[^"]+)"/);
  assert.ok(match, "og:image meta with absolute URL");
  const file = new URL(match[1]).pathname.slice(1);
  assert.match(file, /\.png$/, "the static server sets the content type from the file extension");
  assert.ok(existsSync(path.join(outDir, file)), `out/${file} must exist`);
});

test("COLI Sense is not mentioned", () => {
  assert.doesNotMatch(html, /COLI|geotécnic/i);
});

test("location is Recife and the CTFL certification is not claimed", () => {
  assert.ok(html.includes("RECIFE, PE"), "hero location");
  assert.ok(html.includes("moro em Recife (PE)"), "about text");
  assert.match(html, /<meta name="description" content="[^"]*Recife \(PE\)/);
  assert.doesNotMatch(html, /Campina/);
  assert.doesNotMatch(html, /CTFL|ISTQB/);
});

test("profile photo is exported and referenced", () => {
  assert.ok(existsSync(path.join(outDir, "foto-marcio.jpg")));
  assert.match(html, /src="\/foto-marcio\.jpg"/);
});

test("skip link jumps to the main content", () => {
  assert.match(html, /<a[^>]*href="#conteudo"[^>]*>Pular para o conteúdo<\/a>/);
  assert.match(html, /<main[^>]*id="conteudo"/);
});

test("YouTube channel is linked in the hero and the footer", () => {
  const links = html.match(/href="https:\/\/www\.youtube\.com\/@MW_JS_Testing"/g) ?? [];
  assert.equal(links.length, 2);
});

test("404 page uses the MW identity", () => {
  const notFound = readFileSync(path.join(outDir, "404.html"), "utf8");
  assert.match(notFound, />404</);
  assert.match(notFound, /<a[^>]*href="\/"[^>]*aria-label="Márcio Wendell, início"|<a[^>]*aria-label="Márcio Wendell, início"[^>]*href="\/"/);
  assert.match(notFound, />Voltar ao início</);
});

test("styles cover focus, selection and motion preferences", () => {
  const css = readCss();
  assert.match(css, /::selection/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});

test("canvas scenes are hidden when printing", () => {
  assert.match(readCss(), /@media print\{[^@]*\[data-pixi\]\{display:none/);
});

test("typing line keeps its full text in the HTML", () => {
  assert.ok(html.includes("// disponível: full-stack AI-first"));
});

test("stack has its own section in the menu", () => {
  assert.match(html, /<section id="stack"/);
  assert.match(html, /href="#stack"/);
});

test("pipeline motion graphic lists the delivery steps", () => {
  for (const step of ["Requisito", "Teste BDD", "Código", "Deploy"]) {
    assert.match(html, new RegExp(`>${step}<`), step);
  }
});

test("search engines get a sitemap and robots.txt", () => {
  const sitemap = readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
  assert.match(sitemap, /<loc>https:\/\/marciowendell\.com\.br<\/loc>/);
  const robots = readFileSync(path.join(outDir, "robots.txt"), "utf8");
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/marciowendell\.com\.br\/sitemap\.xml/);
});

test("link previews and canonical URL are set", () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/marciowendell\.com\.br"/);
  assert.match(html, /<meta property="og:title" content="Márcio Wendell · Portfólio"/);
  assert.match(html, /<meta property="og:locale" content="pt_BR"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
});

test("structured data describes the person", () => {
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
  assert.ok(match, "JSON-LD script");
  const person = JSON.parse(match[1]);
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Márcio Wendell");
  assert.ok(person.sameAs.includes("https://github.com/wenderu00"));
});

test("the hub with all projects is linked in the hero, the footer and the @mw/ui card", () => {
  assert.equal((html.match(/href="https:\/\/hub\.marciowendell\.com\.br\/"/g) ?? []).length, 3);
});

test("LinkedIn and CV are linked in the hero and the footer", () => {
  assert.equal((html.match(/href="https:\/\/www\.linkedin\.com\/in\/marcio-wendell"/g) ?? []).length, 2);
  assert.equal((html.match(/href="\/curriculo-marcio-wendell\.pdf"/g) ?? []).length, 2);
});

test("CV page is built from the site content and kept out of search", () => {
  const cv = readFileSync(path.join(outDir, "curriculo.html"), "utf8");
  for (const text of ["Márcio Wendell", "Experiência profissional", "JOIN TECNOLOGIA · DESDE NOV/2025", "Projetos", "@mw/ui", "BioQuest", "Semeadura de agentes", "Effect-TS", "2027", "linkedin.com/in/marcio-wendell"]) {
    assert.ok(cv.includes(text), text);
  }
  assert.match(cv, /<meta name="robots" content="noindex"/);
});

test("mutant game ships its code as real text and leaves GSAP out of the first load", () => {
  assert.match(html, /data-mate-o-mutante/);
  assert.match(html, /<code data-codigo="true">if \(saldo &gt;= preco\) liberarModulo\(\)<\/code>/);
  const scripts = [...html.matchAll(/src="(\/_next\/static\/chunks\/[^"]+\.js)"/g)].map((m) => m[1]);
  assert.ok(scripts.length > 0, "initial scripts");
  for (const src of scripts) {
    assert.doesNotMatch(readFileSync(path.join(outDir, src), "utf8"), /morphSVG/, `${src} must not bundle GSAP`);
  }
});

test("footer tells visitors the site uses Microsoft Clarity and no cookies", () => {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  assert.match(footer, /Microsoft Clarity/);
  assert.match(footer, /não usa cookies/);
});

test("interface copy never uses an em dash", () => {
  assert.doesNotMatch(html, /—/);
});
