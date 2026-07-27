/**
 * Build a single self-contained HTML file.
 *
 * The prototype has to survive being emailed, dropped in a Slack thread, or
 * opened from a USB stick by someone who does not have Node and should not need
 * it. Vite's normal output is a folder of assets referenced by absolute paths,
 * which breaks on file:// — and even with relative paths, a browser refuses to
 * fetch an external ES module from file:// on CORS grounds.
 *
 * An *inline* module script has nothing to fetch, so it just runs. That is the
 * whole trick: fold the CSS and the JS into the HTML and the file becomes
 * portable.
 *
 * No new dependency for this — it is a read, two replaces, and a write.
 */

import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const out = join(root, "everstage-signal.html");

let html = readFileSync(join(dist, "index.html"), "utf8");

const assets = readdirSync(join(dist, "assets"));
const css = assets.find((f) => f.endsWith(".css"));
const js = assets.find((f) => f.endsWith(".js"));

if (!css || !js) {
  throw new Error("Expected one CSS and one JS asset in dist/assets");
}

let cssSource = readFileSync(join(dist, "assets", css), "utf8");

/*
 * Fonts have to travel inside the file too.
 *
 * Vite emits `url(./inter-8kRkwJBP.woff2)` — a bare relative filename, because
 * the stylesheet lives in the same directory as the asset. Fold each one in as
 * a base64 data URI. Without this the file looks fine where it was built and
 * silently falls back to Georgia everywhere else, which is the worst kind of
 * break: invisible to the person who made it.
 */
for (const match of [...cssSource.matchAll(/url\(\.\/([^)"']+\.(woff2?|ttf|otf))\)/g)]) {
  const [ref, file, ext] = match;
  const mime = ext === "woff2" ? "font/woff2" : ext === "woff" ? "font/woff" : `font/${ext}`;
  const data = readFileSync(join(dist, "assets", file)).toString("base64");
  cssSource = cssSource.replace(ref, `url(data:${mime};base64,${data})`);
  console.log(`    font inlined ${file}`);
}
const jsSource = readFileSync(join(dist, "assets", js), "utf8");

// A literal </script> inside the bundle would close the tag early. This is the
// one escaping hazard in the whole approach.
const safeJs = jsSource.replace(/<\/script/gi, "<\\/script");

/*
 * Replacer FUNCTIONS, not strings. `String.replace` with a string replacement
 * interprets `$&`, `$\'`, `` $` `` and `$1` as insertion patterns — and minified
 * JavaScript is full of `$` sequences, so a string replacement quietly splices
 * the matched tag back into the middle of the bundle. A function replacement
 * does no such interpretation.
 */
html = html
  .replace(
    new RegExp(`<link[^>]*href="[^"]*${css}"[^>]*>`),
    () => `<style>\n${cssSource}\n</style>`
  )
  .replace(
    new RegExp(`<script[^>]*src="[^"]*${js}"[^>]*></script>`),
    () => `<script type="module">\n${safeJs}\n</script>`
  )
  // Nothing to preload once everything is inline.
  .replace(/<link rel="modulepreload"[^>]*>/g, "");

/*
 * Anything the page would still have to fetch means it is not standalone. Check
 * for any surviving url() that is not already a data URI — the earlier version
 * of this guard only looked for "assets/" and missed the font files entirely,
 * because Vite writes them as bare relative filenames.
 */
const external = [...html.matchAll(/url\((?!data:)([^)]+)\)/g)].map((m) => m[1]);
if (html.includes("assets/") || external.length > 0) {
  throw new Error(
    `Not standalone — these would still be fetched: ${external.join(", ") || "assets/"}`
  );
}

writeFileSync(out, html);

/*
 * THE SAME FILE, WRITTEN TWICE, AND THE SECOND ONE IS THE LIVE SITE.
 *
 * GitHub Pages serves this repo from `main` at `/docs`, so `docs/index.html` is
 * what https://sandeepbalaji-j.github.io/everstage-signal/ actually loads. It
 * cannot be the repo's own `index.html`: that one is Vite's dev entry, a
 * five-line stub pointing at `/src/main.tsx`, and overwriting it would trade a
 * working `npm run dev` for a working deploy.
 *
 * It is emitted here rather than copied by hand because a deployed artifact that
 * has to be remembered is a deployed artifact that goes stale — the live site
 * would keep serving whatever build the last person thought to copy across.
 */
const pages = resolve(root, "docs/index.html");
mkdirSync(dirname(pages), { recursive: true });
writeFileSync(pages, html);

const kb = (n) => `${(n / 1024).toFixed(0)} kB`;
console.log(`  wrote everstage-signal.html  ${kb(statSync(out).size)}`);
console.log(`  wrote docs/index.html        ${kb(statSync(pages).size)}  (GitHub Pages)`);
console.log(`    css inlined  ${kb(cssSource.length)}`);
console.log(`    js  inlined  ${kb(jsSource.length)}`);
console.log(`  open it directly — no server, no Node, no network.`);
