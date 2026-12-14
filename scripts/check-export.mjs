import assert from "node:assert/strict";
import fs from "node:fs";
import { LOCALE_PATHS } from "../src/i18n/config.ts";
import { MESSAGES } from "../src/i18n/messages.ts";
import { PROJECTS, THEMES, markFor } from "../src/content/projects.ts";

const root = new URL("../out/", import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), "utf8");
const exists = path => fs.existsSync(new URL(path, root));
const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const entry = read("index.html");
assert.ok(!entry.includes("<article"), "the root page should only select a language");
const alternates = { "zh-Hans": "/zh-Hans/", "zh-Hant": "/zh-Hant/", en: "/en/", ja: "/ja/", "x-default": "/" };
for (const [locale, home] of Object.entries(LOCALE_PATHS)) {
  assert.equal(home, `/${locale}/`);
  assert.ok(entry.includes(`href="${home}"`), `root missing the no-script link to ${home}`);
  const copy = MESSAGES[locale];
  const html = read(home.slice(1) + "index.html").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.ok(html.includes(`lang="${locale}"`));
  assert.ok(html.includes(`rel="canonical" href="https://evanyang611.github.io${home}"`));
  for (const [lang, path] of Object.entries(alternates)) {
    const link = `hrefLang="${lang}" href="https://evanyang611.github.io${path}"`;
    assert.ok(html.includes(link) && entry.includes(link), `wrong alternate for ${lang}`);
  }
  assert.equal(Array.from(html.matchAll(/<h1\b/g)).length, 1);
  assert.equal(Array.from(html.matchAll(/<article\b/g)).length, PROJECTS.length);
  const main = html.split('<main id="main">')[1].split('</main>')[0];
  const positions = ["intro","work","about","contact"].map(id => main.indexOf(`id="${id}"`));
  assert.ok(positions.every((p,i) => p >= 0 && (!i || p > positions[i-1])), `${locale}: wrong section order`);
  const intro = main.slice(positions[0],positions[1]).split("</section>")[0];
  const about = main.slice(positions[2],positions[3]);
  const textNodes = intro.split(">").slice(1).map(part => part.split("<")[0].trim()).filter(Boolean);
  assert.deepEqual(textNodes, ["Evan Yang",escape(copy.profile.role),"Shanghai, China","yqh611@gmail.com"]);
  assert.ok(main.includes(`id="work-title">${escape(copy.work.title)}</h2>`));
  assert.ok(about.includes(escape(copy.nav.about)));
  assert.deepEqual([...about.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => match[1]), copy.profile.paragraphs.map(escape));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, "duplicate id");
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `${locale}: broken #${id}`);
  for (const theme of THEMES) {
    assert.ok(html.includes(`id="work-${theme.id}"`) && html.includes(theme.title));
    const section = html.split(`id="work-${theme.id}"`)[1].split("</section>")[0];
    assert.deepEqual([...section.matchAll(/data-project-id="([^"]+)"/g)].map(m => m[1]), PROJECTS.filter(p => p.theme === theme.id).map(p => p.id));
  }
  for (const project of PROJECTS) {
    const article = html.split(`data-project-id="${project.id}"`)[1].split("</article>")[0];
    const item = copy.projects[project.id];
    const plainArticle = article.replace(/<[^>]+>/g, "");
    for (const field of ["title","product"]) assert.ok(plainArticle.includes(escape(item[field])));
    assert.equal([...article.matchAll(/aria-haspopup="dialog"/g)].length, 2);
    assert.ok(article.includes(`<dialog id="case-${project.id}"`));
    assert.deepEqual([...article.matchAll(/data-view="([^"]+)"/g)].map(m => m[1]), [project.view, project.view]);
    assert.ok(!/\/images\/[^"]*-cover\.(png|jpg)/.test(article));
    assert.ok(exists(markFor(project.view).slice(1)));
    const view = item.detail;
    for (const t of [...Object.values(view.story), ...view.steps.flatMap(step => [step.title, step.body])]) assert.ok(article.includes(escape(t)), `${locale}: missing ${project.id} case text`);
  }
  assert.ok(!/<audio|<video|href="[^"]*\/(?:aigc|ai-agent)\//i.test(html));
  assert.ok(html.includes("mailto:yqh611@gmail.com"));
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"?#]*)/g)) assert.ok(exists(url.slice(1)), `${locale}: missing ${url}`);
  console.log(`${locale}: one profile, three themes, ${PROJECTS.length} case dialogs, anchors, links and assets verified`);
}
for (const prefix of ["/", ...Object.values(LOCALE_PATHS), "/zh-CN/", "/zh-TW/"]) {
  const home = { "/zh-CN/": "/zh-Hans/", "/zh-TW/": "/zh-Hant/" }[prefix] ?? prefix;
  const slugs = ["aigc/", "ai-agent/"];
  if (prefix === "/") slugs.push("portfolio/");
  if (prefix !== home) slugs.push("");
  for (const old of slugs) {
    const html = read(`${prefix.slice(1)}${old}index.html`);
    const target = home + (old === "ai-agent/" ? "#work" : "");
    assert.ok(html.includes('name="robots" content="noindex"') && !/<article|<img|<main/.test(html));
    assert.ok(html.includes(`http-equiv="refresh" content="0;url=${target}"`));
  }
}
assert.ok(!exists("aigc/images/") && !exists("aigc/sources.json"), "retired gallery assets are still published");
console.log("Old shared URLs contain only redirects. Gallery media excluded.");
