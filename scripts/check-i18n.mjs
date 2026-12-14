import assert from "node:assert/strict";
import { LOCALES as locales } from "../src/i18n/config.ts";
import { MESSAGES as messages } from "../src/i18n/messages.ts";
import { PROJECTS, THEMES } from "../src/content/projects.ts";

function entries(value, path = "") {
  if (typeof value === "string") return [[path, value]];
  return Object.entries(value).flatMap(([key, child]) => entries(child, `${path}.${key}`));
}
const baseline = entries(messages["zh-Hans"]);
for (const locale of locales) {
  const translated = entries(messages[locale]);
  assert.deepEqual(translated.map(([key]) => key), baseline.map(([key]) => key), `${locale}: translation structure or array lengths differ`);
  for (let i = 0; i < baseline.length; i++) {
    const [key, value] = translated[i];
    assert.ok(value.trim(), `${locale}: empty ${key}`);
    assert.deepEqual(value.match(/\{\w+\}/g) ?? [], baseline[i][1].match(/\{\w+\}/g) ?? [], `${locale}: damaged placeholder ${key}`);
  }
  assert.deepEqual(Object.keys(messages[locale].projects), PROJECTS.map(p => p.id));
  for (const { id } of PROJECTS) {
    const item = messages[locale].projects[id];
    assert.ok(item.title.trim() && item.product.trim());
    const v = item.detail;
    assert.equal(v.steps.length, 4);
    assert.equal(v.choices.length, 3);
    assert.ok(["definition", "usage", "strength", "tech"].every(k => v.story[k]?.trim()) && v.steps.every(s => s.title.trim() && s.body.trim()));
  }
  assert.equal(messages[locale].profile.paragraphs.length, 4);
  console.log(`${locale}: ${translated.length} translated strings, ${PROJECTS.length} complete project cases`);
}
assert.deepEqual(THEMES.map(theme => theme.title), ["AI for investors", "AI for builders", "AI for ACGers"]);
