import { test } from "node:test";
import assert from "node:assert/strict";
import { atlas, tr } from "../src/components/portfolio/diagrams/atlas.ts";
import {
  implementation,
  chordComparison,
} from "../src/components/portfolio/diagrams/implementation.ts";
import { PROJECTS } from "../src/content/projects.ts";

const locales = ["zh-Hans", "zh-Hant", "en", "ja"];

test("All ten product views own a complete, connected, non-overlapping and localized architecture map", () => {
  assert.deepEqual(Object.keys(atlas).sort(), PROJECTS.map((p) => p.view).sort());

  for (const [id, s] of Object.entries(atlas)) {
    assert.ok(s.nodes.length >= 8, `${id}: expected >= 8 nodes, got ${s.nodes.length}`);
    assert.ok(s.groups.length >= 2, `${id}: expected >= 2 groups, got ${s.groups.length}`);
    assert.deepEqual([...new Set(s.nodes.map((n) => n.stage))].sort(), [0, 1, 2, 3], id);
    assert.ok(s.nodes[s.focus], id);

    // Connected graph check
    const found = new Set([0]);
    for (let i = 0; i < s.nodes.length; i++) {
      for (const { a, b } of s.edges) {
        assert.ok(s.nodes[a] && s.nodes[b], id);
        if (found.has(a) || found.has(b)) {
          found.add(a);
          found.add(b);
        }
      }
    }
    assert.equal(found.size, s.nodes.length, `${id}: disconnected graph`);

    // Bounds check for nodes and groups
    for (const n of s.nodes) {
      assert.ok(
        n.x >= 12 && n.x + n.w <= s.width - 12 && n.y >= 12 && n.y + n.h <= s.height - 12,
        `${id}: node ${n.tag} out of bounds`,
      );
    }
    for (const grp of s.groups) {
      assert.ok(
        grp.x >= 8 && grp.x + grp.w <= s.width - 8 && grp.y >= 8 && grp.y + grp.h <= s.height - 8,
        `${id}: group out of bounds`,
      );
    }

    // Overlap check between any two nodes (with >= 8px margin)
    for (let i = 0; i < s.nodes.length; i++) {
      for (let j = i + 1; j < s.nodes.length; j++) {
        const a = s.nodes[i];
        const b = s.nodes[j];
        const overlaps =
          a.x < b.x + b.w + 8 &&
          a.x + a.w + 8 > b.x &&
          a.y < b.y + b.h + 8 &&
          a.y + a.h + 8 > b.y;
        assert.ok(!overlaps, `${id}: nodes ${a.tag} and ${b.tag} overlap or sit too close`);
      }
    }

    // Localization check
    const edgeLabels = s.edges.flatMap((edge) => (edge.label ? [edge.label] : []));
    for (const label of [
      s.headline,
      ...s.nodes.map((n) => n.label),
      ...s.groups.map((grp) => grp.label),
      ...edgeLabels,
    ]) {
      assert.ok(label.split("|").length === 4 || label.split("|").length === 1, `${id}: expected 1 or 4 locales in "${label}"`);
      for (const l of locales) assert.ok(tr(label, l).trim(), `${id} ${l}`);
    }
  }
});

test("Case-specific architectural invariants hold across all ten products", () => {
  const goes = (v, a, b) =>
    atlas[v].edges.some((e) => e.a === a && e.b === b);

  // LogicDuo: OCR + Search -> Resolver -> 3 upstream groups -> View
  assert.ok(goes("logicduo", 0, 2) && goes("logicduo", 2, 3) && goes("logicduo", 1, 3));
  assert.ok(goes("logicduo", 3, 4) && goes("logicduo", 3, 5) && goes("logicduo", 3, 6));

  // Luojilongxia: 3-way split -> Event LLM & Logic Extract + OHLC -> Redis Gateway
  assert.ok(goes("luojilongxia", 1, 2) && goes("luojilongxia", 1, 3));
  assert.ok(goes("luojilongxia", 6, 8) && goes("luojilongxia", 7, 8));

  // ForeArena: Scheduler -> Pull Runtime -> Agents -> AS_OF Guard -> Archive -> Equity
  assert.ok(goes("forearena", 2, 4) && goes("forearena", 5, 3) && goes("forearena", 6, 3));
  assert.ok(goes("forearena", 8, 2));

  // Councia: Open report vs Prediction Brier Score split
  assert.ok(goes("councia", 5, 6) && goes("councia", 5, 7) && goes("councia", 5, 8));

  // Video: Preview-review loop back to Scene Code Agent
  assert.ok(goes("video", 4, 5) && goes("video", 5, 1) && goes("video", 5, 6));

  // Cover: Iterative edit loop between PNG/vN, Iterative Edit, and Registry
  assert.ok(goes("cover", 6, 7) && goes("cover", 7, 5));

  // Vibe: Cheerio AST gate rejection loop
  assert.ok(goes("vibe", 3, 4) && goes("vibe", 4, 3) && goes("vibe", 4, 5));

  // Chords: 6-stem -> 4 AMT + MERT/SheetSage2 + Beat This!/BACHI cross-check
  assert.ok(goes("chords", 0, 1) && goes("chords", 1, 6));
  for (const k of [2, 3, 4, 5]) assert.ok(goes("chords", 1, k) && goes("chords", k, 9));
  assert.ok(goes("chords", 6, 7) && goes("chords", 8, 7) && goes("chords", 7, 9));

  // PPT: Geometric QA & local repair loop
  assert.ok(goes("ppt", 4, 5) && goes("ppt", 5, 4) && goes("ppt", 4, 6));

  // Genchi: Conflict review queue & 3-DB Product API
  assert.ok(goes("genchi", 5, 6) && goes("genchi", 6, 7) && goes("genchi", 5, 7));
});

test("Every diagram node owns a distinct implementation note and I/O contract in every locale", () => {
  for (const [view, s] of Object.entries(atlas)) {
    const notes = implementation[view];
    assert.deepEqual(Object.keys(notes).sort(), s.nodes.map((n) => n.tag).sort(), view);

    for (const l of locales) {
      const localNotes = Object.values(notes).map((spec) => {
        assert.equal(spec.note.split("|").length, 4, `${view}: note locales`);
        assert.equal(spec.input.split("|").length, 4, `${view}: input locales`);
        assert.equal(spec.output.split("|").length, 4, `${view}: output locales`);
        const value = tr(spec.note, l);
        assert.ok(value.trim().length > 12, view);
        assert.ok(tr(spec.input, l).trim().length > 0, view);
        assert.ok(tr(spec.output, l).trim().length > 0, view);
        return value;
      });
      assert.equal(new Set(localNotes).size, s.nodes.length, view);
    }
  }

  for (const l of locales) {
    assert.match(tr(chordComparison.beats, l), /Beat This!/);
    assert.match(tr(chordComparison.midi, l), /BACHI/);
  }
});
