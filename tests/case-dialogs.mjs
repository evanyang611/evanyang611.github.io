// Run against the local static export. An existing Playwright installation may be supplied by path.
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PROJECTS } from "../src/content/projects.ts";
import { atlas, tr } from "../src/components/portfolio/diagrams/atlas.ts";
import { implementation } from "../src/components/portfolio/diagrams/implementation.ts";
const { chromium } = (
  await import(
    createRequire(import.meta.url).resolve(process.env.PORTFOLIO_PLAYWRIGHT || "playwright")
  )
).default;
const out = process.env.PORTFOLIO_QA_OUTPUT;
if (out) fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const [lang, path, w, h] of [
      ["en", "en/", 1440, 900],
      ["zh-Hans", "zh-Hans/", 1360, 860],
      ["ja", "ja/", 390, 844],
      ["zh-Hant", "zh-Hant/", 320, 720],
    ]) {
      const pg = await browser.newPage({
          viewport: { width: w, height: h },
          reducedMotion: "reduce",
        }),
        errors = [];
      pg.on("response", (res) => {
        if (res.status() >= 400) errors.push(res.status() + " " + new URL(res.url()).pathname);
      });
      pg.on("pageerror", (err) => errors.push(err.message));
      pg.on("request", (req) => {
        if (!req.url().startsWith("http://127.0.0.1:8071/") && !req.url().startsWith("data:"))
          errors.push("unexpected remote");
        if (req.method() !== "GET") errors.push(req.method());
      });
      await pg.goto("http://127.0.0.1:8071/" + path);
      await pg.waitForSelector("header[data-state=hidden]", { state: "attached" });
      await pg.evaluate(() => document.fonts.ready);
      assert.equal(await pg.locator("html").getAttribute("lang"), lang);
      const ids = await pg
        .locator("article[data-project-id]")
        .evaluateAll((es) => es.map((e) => e.id));
      assert.deepEqual(
        ids,
        PROJECTS.map((p) => p.id),
      );
      assert.deepEqual(
        await pg.locator("#work-investors article").evaluateAll((els) => els.map((e) => e.id)),
        ["logicduo", "luojilongxia-api", "forearena", "councia"],
      );
      for (const [idx, id] of ids.entries()) {
        const card = pg.locator("article#" + id),
          title = card.locator("h4 button"),
          cover = card.locator("figure>button"),
          d = card.locator("dialog");
        for (const [j, trigger] of [title, cover].entries()) {
          await trigger.scrollIntoViewIfNeeded();
          await pg.waitForTimeout(30);
          const before = await pg.evaluate(() => scrollY);
          if (j === 0) {
            await trigger.focus();
            await pg.keyboard.press("Enter");
          } else {
            await trigger.click();
          }
          assert.ok(await d.evaluate((e) => e.matches(":modal")));
          assert.ok(await d.locator("[data-close]").evaluate((e) => e === document.activeElement));

          assert.equal(await title.innerText(), await d.locator("h2").innerText());
          assert.equal(
            await d.locator("[data-mode=live]").getAttribute("data-view"),
            PROJECTS[idx].view,
          );
          assert.equal(
            await card.locator("[data-mode=cover]").getAttribute("data-view"),
            PROJECTS[idx].view,
          );
          assert.equal(await pg.locator("dialog[open]").count(), 1);
          if (j === 0) {
            const demo = d.locator("[data-mode=live]");
            const view = await demo.getAttribute("data-view");
            const diagram = d.locator(`figure[data-engineering="${view}"]`);
            const vector = diagram.locator("svg[data-architecture-svg]");
            await vector.waitFor({ state: "visible" });
            assert.equal(await vector.getAttribute("data-theme"), "light");
            const contrast = await vector.evaluate((svg) => {
              const rgb = (fill) =>
                getComputedStyle(fill)
                  .fill.match(/[\d.]+/g)
                  .map(Number);
              const luminance = (rgb) =>
                rgb.slice(0, 3).reduce((sum, n, i) => {
                  const v = n / 255;
                  return (
                    sum +
                    [0.2126, 0.7152, 0.0722][i] *
                      (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
                  );
                }, 0);
              const paper = rgb(svg.querySelector("[data-svg-bg]"));
              const ratios = [...svg.querySelectorAll("g[data-node]")].map((node) => {
                const surface = rgb(node.querySelector("rect[data-node-card]"));
                const alpha = surface[3] ?? 1;
                const bg = luminance(
                  surface.slice(0, 3).map((n, i) => n * alpha + paper[i] * (1 - alpha)),
                );
                const fg = luminance(rgb(node.querySelector("text[data-node-label]")));
                return (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
              });
              const overflows = [...svg.querySelectorAll("g[data-node]")].flatMap((node) => {
                const card = node.querySelector("rect[data-node-card]")?.getBBox();
                if (!card) return [];
                return ["text[data-node-label]", "text[data-node-tag]"].flatMap((sel) => {
                  const t = node.querySelector(sel);
                  const b = t?.getBBox();
                  if (!b) return [];
                  return b.x < card.x + 4 || b.x + b.width > card.x + card.width - 4
                    ? [`${sel}:${t.textContent}`]
                    : [];
                });
              });
              return { paper: luminance(paper), minLabel: Math.min(...ratios), overflows };
            });
            assert.ok(
              contrast.paper > 0.8 && contrast.minLabel >= 4.5,
              JSON.stringify({ lang, view, contrast }),
            );
            assert.deepEqual(contrast.overflows, [], `Text overflow in ${lang} ${view}`);
            assert.ok((await vector.locator("[data-node]").count()) >= 8);
            assert.ok((await vector.locator("[data-edge]").count()) >= 7);
            assert.ok((await vector.locator("[data-group]").count()) >= 2);
            if (out && (lang === "zh-Hans" || lang === "ja")) {
              await demo
                .locator("img")
                .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
              await demo.screenshot({
                style: "dialog [class*=dialogBar]{visibility:hidden!important}",
                path: out + "/" + lang + "-" + view + "-screen.png",
              });
              await diagram.screenshot({
                style: "dialog [class*=dialogBar]{visibility:hidden!important}",
                path: out + "/" + lang + "-" + view + "-flow.png",
              });
            }
            const firstNode = vector.locator("[data-node]").first();
            await firstNode.focus();
            await pg.keyboard.press("Enter");
            await vector
              .locator("[data-node='0'][aria-pressed=true]")
              .waitFor({ state: "attached" });
            assert.equal(await firstNode.getAttribute("aria-pressed"), "true");
            assert.equal(await diagram.locator("[data-stage]").getAttribute("data-stage"), "0");
            assert.ok(await firstNode.evaluate((e) => e === e.getRootNode().activeElement));
            const note = diagram.locator("[data-note-for]");
            for (const [i, node] of atlas[view].nodes.entries()) {
              const graphNode = vector.locator(`[data-node="${i}"]`);
              await graphNode.focus();
              await pg.keyboard.press("Enter");
              await diagram.locator(`[data-note-for="${node.tag}"]`).waitFor();
              assert.equal(
                await note.locator("p").innerText(),
                tr(implementation[view][node.tag].note, lang),
              );
              assert.equal(await note.locator("dd").count(), 2);
            }
            if (w <= 390) {
              await diagram.locator("select").selectOption("1");
              assert.equal(await note.getAttribute("data-note-for"), atlas[view].nodes[1].tag);
            }
            if (view === "chords") {
              await diagram.locator("summary").click();
              assert.match(
                await diagram.locator("details[open]").innerText(),
                /Beat This![\s\S]*BACHI/,
              );
              await diagram.locator("summary").click();
            }
            await diagram.locator("[data-zoom-action=plus]").click();
            assert.equal(await diagram.locator("[data-zoom]").getAttribute("data-zoom"), "2");
            await diagram.locator("[data-zoom-action=fit]").click();
            assert.equal(await diagram.locator("[data-zoom]").getAttribute("data-zoom"), "1");
            const picks = demo.locator("button[data-pick]");
            assert.equal(await picks.count(), 3);
            await picks.last().click();
            assert.equal(await demo.getAttribute("data-choice"), "2");
            assert.equal(await picks.last().getAttribute("aria-pressed"), "true");
            if (view === "logicduo") {
              assert.ok(await demo.locator("input").inputValue());
              await demo.locator(".lens-drop").click();
              assert.ok((await demo.getByRole("status").textContent()).trim());
            } else if (view === "luojilongxia") {
              assert.match(
                await demo.locator(".journal-api code").innerText(),
                /instrument-daily-bars/,
              );
              assert.ok(await demo.locator("pre").isVisible());
            } else if (view === "forearena") {
              assert.match(await demo.locator(".fore-report>b").innerText(), /BTC-USD/);
            } else if (view === "councia") {
              assert.equal(
                await demo.locator(".council-row>div>small").innerText(),
                await picks.last().innerText(),
              );
            } else if (view === "video") {
              await demo.locator(".film-transport button").click();
              assert.match(
                await demo.locator(".film-monitor>img").getAttribute("src"),
                /svg-data-frame.jpg/,
              );
            } else if (view === "cover") {
              await demo.locator(".cover-brief button").click();
              assert.ok(await demo.locator(".cover-chat textarea").isVisible());
              await demo.locator(".studio-nav .rp-nav button").first().click();
            } else if (view === "vibe") {
              assert.match(
                await demo.locator(".vibe-pages [data-layer='0'] img").getAttribute("src"),
                /vibe\/2.webp/,
              );
            } else if (view === "ppt") {
              await demo.locator(".slide-pager button").last().click();
              assert.match(await demo.locator(".slide-stage>img").getAttribute("src"), /2-1.webp/);
            } else if (view === "chords") {
              assert.ok(await demo.locator(".chord-score").isVisible());
              await picks.nth(1).click();
              await demo.locator(".track button").first().click();
              assert.equal(await demo.locator(".track[data-muted=true]").count(), 3);
              await demo.locator(".chord-nav button").click();
              assert.ok(await demo.locator(".chord-upload").isVisible());
              await demo.locator(".chord-nav button").click();
            } else if (view === "genchi") {
              await demo.locator(".gen-bottom button").click();
              assert.ok(await demo.locator(".gen-week>div:last-child[data-lit=true]").isVisible());
              await demo.locator(".gen-bottom button").click();
            }
            await d.locator("button").first().focus();
            await pg.keyboard.press("Tab");
            assert.ok(
              await d.evaluate((e) => e.contains(document.activeElement)),
              "keyboard left dialog",
            );

            assert.ok((await d.locator("dl[class*=story]").textContent()).length > 30);
            const layout = await d.evaluate((e) => ({
              width: e.clientWidth,
              scroll: e.scrollWidth,
              overs: [...e.querySelectorAll("input,button,p,strong,svg")]
                .filter(
                  (v) =>
                    !v.matches("svg[data-architecture-svg]") &&
                    v.getBoundingClientRect().width > 0 &&
                    v.getBoundingClientRect().right > e.getBoundingClientRect().right + 2,
                )
                .map((v) => v.outerHTML.slice(0, 90)),
            }));
            assert.ok(
              layout.scroll <= layout.width + 1 && !layout.overs.length,
              JSON.stringify({ lang, id, layout }),
            );
            await pg.keyboard.press("Escape");
          } else {
            if (idx === 2 && w > 900) {
              await pg.mouse.click(2, 2);
            } else {
              await d.locator("[data-close]").click();
            }
          }
          await d.waitFor({ state: "hidden" });
          assert.ok(await trigger.evaluate((e) => e === document.activeElement));
          assert.ok(
            Math.abs(before - (await pg.evaluate(() => scrollY))) <= 2,
            "scroll not restored " +
              lang +
              " " +
              id +
              " " +
              before +
              " " +
              (await pg.evaluate(() => scrollY)),
          );
        }
      }
      if (out && lang === "zh-Hans") {
        await pg.locator("#work-builders").evaluate((e) => e.scrollIntoView());
        await pg.screenshot({ path: out + "/work-overview.jpg", type: "jpeg", quality: 82 });
      }
      assert.deepEqual(errors, []);
      await pg.close();
      console.log(
        lang,
        w,
        "10 title + 10 cover entries, 10 independent products, local interaction, scroll, focus, layout: OK",
      );
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
