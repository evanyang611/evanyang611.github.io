import { useState } from "react";
import { Act, Art, Brand, Field, Nav, Pick, useDemo } from "./shared";
import { Glyph } from "./Glyph";

const films = ["oneshot-3d", "kinetic-type", "svg-data"];
export function VideoStudio() {
  const { copy: c, labels, choice, t } = useDemo();
  const [frame, setFrame] = useState(false);
  const still = (i: number, f = false) =>
    "/work-samples/" + films[i] + (f ? "-frame" : "") + ".jpg";
  return (
    <div className="rp-film">
      <div className="studio-nav">
        <Brand name={labels.brand} />
        <Nav />
      </div>
      <div className="film-intro">
        <small>VIDEO WORKBENCH</small>
        <strong>{c.headline}</strong>
        <p>{c.lead}</p>
      </div>
      <div className="film-desk">
        <div className="film-monitor">
          <Art src={still(choice, frame)} />
          <div className="film-transport">
            <Act
              label={t(
                "切换样片关键帧",
                "切換樣片關鍵格",
                "Step through sample frames",
                "サンプルのコマを切り替え",
              )}
              click={() => setFrame(!frame)}
            >
              <Glyph name="play" />
            </Act>
            <code>00:0{frame ? 4 : 0}</code>
            <div>
              <i style={{ width: frame ? "54%" : "6%" }} />
            </div>
            <span>16:9</span>
          </div>
        </div>
        <div className="film-brief">
          <small>
            {labels.sample}　/　0{choice + 1}
          </small>
          <b>{c.choices[choice]}</b>
          <label>
            {c.field}
            <Field prompt={c.field} multiline />
          </label>
          <Act className="studio-primary">{c.action} →</Act>
        </div>
      </div>
      <div className="film-shelf">
        <div>
          <b>{c.nav[0]}</b>
          <small>42 {t("种动画风格", "種動畫風格", "animation styles", "種のスタイル")}</small>
        </div>
        <div className="film-reel">
          {films.map((f, i) => (
            <Pick i={i} key={f} after={() => setFrame(false)}>
              <Art src={still(i)} />
              <span>
                <code>0{i + 1}</code>
                {c.choices[i]}
              </span>
            </Pick>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CoverStudio() {
  const { copy: c, labels, t, choice } = useDemo();
  const [desk, setDesk] = useState(false);
  const src = (i: number) => "/work-samples/covers/" + i + ".webp";
  const ref = t("模板参考", "範本參考", "Reference", "参考画像"),
    result = t("生成示例", "生成範例", "Finished sample", "制作例");
  const prints = [
    [0, 1, 2],
    [0, 3, 1],
    [1, 2, 0],
  ][choice];
  const board = (
    <div className="cover-prints">
      {[0, 1, 2].map((n) => (
        <div key={n} data-sheet={n}>
          <Art src={src(prints[n])} />
          <small>{prints[n] === 1 ? result : ref}</small>
        </div>
      ))}
    </div>
  );
  const shelf = (
    <div className="cover-select">
      {c.choices.map((x, i) => (
        <Pick key={x} i={i}>
          <Art src={src([0, 3, 2][i])} />
          <b>{x}</b>
          <small>3:4</small>
        </Pick>
      ))}
    </div>
  );
  return (
    <div className="rp-covers">
      <div className="studio-nav">
        <Brand name={labels.brand} />
        <Nav>
          <Act click={() => setDesk(false)}>{c.nav[0]}</Act>
          <Act click={() => setDesk(true)}>
            {t("制作工作台", "製作工作台", "Cover workspace", "制作画面")}
          </Act>
        </Nav>
      </div>
      {!desk ? (
        <>
          <div className="cover-hero">
            <div>
              <small>
                {labels.brand}　/　{c.name}
              </small>
              <strong>{c.headline}</strong>
              <p>{c.lead}</p>
              <div className="cover-brief">
                <Field key={choice} prompt={c.field} multiline initial={c.details[choice]} />
                <Act click={() => setDesk(true)}>
                  {t("进入工作台", "進入工作台", "Open workspace", "制作画面へ")} →
                </Act>
              </div>
            </div>
            {board}
          </div>
          <div className="cover-shelf">
            <b>{ref}</b>
            {shelf}
          </div>
        </>
      ) : (
        <div className="cover-workbench">
          <aside>
            <b>{c.name}</b>
            <small>{labels.sample}</small>
            <span>＋　{t("新建对话", "建立對話", "New chat", "新しい会話")}</span>
          </aside>
          <div className="cover-chat">
            <small>{t("创作对话", "製作對話", "Creative brief", "制作チャット")}</small>
            <b>{c.details[choice]}</b>
            <div>{c.lead}</div>
            <Field prompt={c.field} multiline initial={c.details[choice]} />
            <Act className="studio-primary">{c.action} ↗</Act>
          </div>
          <div className="cover-library">
            <b>{c.nav[0]}</b>
            {shelf}
          </div>
        </div>
      )}
    </div>
  );
}

const themes = ["PORTO ROCHA", "Stripe", "Liquid Death"],
  vibeSrc = ["porto-rocha", "stripe", "liquid"];
export function VibeLibrary() {
  const { copy: c, t, labels, choice } = useDemo();
  return (
    <div className="rp-vibe">
      <div className="vibe-nav">
        <Brand name={labels.brand} />
        <span>Vibe Coding</span>
        <Nav />
      </div>
      <div className="vibe-hero">
        <div>
          <small>VIBE CODING / FRONTEND TEMPLATES</small>
          <strong>{c.headline}</strong>
          <p>{c.lead}</p>
          <Act className="vibe-link">{c.action} ↓</Act>
        </div>
        <div className="vibe-pages">
          {[2, 1, 0].map((n) => (
            <div key={n} data-layer={n}>
              <div className="browser-dot">
                <i />
                <i />
                <i />
                <code>{vibeSrc[(choice + n) % 3]} · demo</code>
              </div>
              <Art src={"/work-samples/vibe/" + ((choice + n) % 3) + ".webp"} />
            </div>
          ))}
        </div>
      </div>
      <div className="vibe-library">
        <label>
          <Glyph name="search" />
          <Field prompt={c.field} />
        </label>
        <div className="vibe-filters">
          <b>{t("使用场景", "使用情境", "Use case", "用途")}</b>
          {c.choices.map((s, i) => (
            <Pick key={s} i={i}>
              {s}
            </Pick>
          ))}
        </div>
        <div className="vibe-palette">
          <b>{t("主色调", "主色調", "Palette", "配色")}</b>
          {["#eb6356", "#e6b765", "#8da08b", "#5f8cd4", "#b89ee5", "#262630"].map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
          <small>{themes[choice]}</small>
        </div>
      </div>
    </div>
  );
}

export function SlideStudio() {
  const { labels, t, choice, copy: c } = useDemo();
  const [page, setPage] = useState(0);
  const img = (i: number) => "/work-samples/slides/" + choice + "-" + i + ".webp";
  const names = [
    t("封面", "封面", "Cover", "表紙"),
    t("内容页", "內容頁", "Inside page", "本文"),
    t("内容页", "內容頁", "Inside page", "本文"),
  ];
  return (
    <div className="rp-slides">
      <div className="studio-nav">
        <Brand name={labels.brand} />
        <Nav />
      </div>
      <div className="slide-title">
        <small>POWERPOINT　/　16:9</small>
        <strong>{c.headline}</strong>
        <p>{c.lead}</p>
      </div>
      <div className="slide-editor">
        <div className="slide-index">
          <b>{c.nav[0]}</b>
          {c.choices.map((x, i) => (
            <Pick key={x} i={i} after={() => setPage(0)}>
              <Art src={"/work-samples/slides/" + i + "-0.webp"} />
              <span>{x}</span>
            </Pick>
          ))}
        </div>
        <div className="slide-stage">
          <div className="slide-meta">
            <b>{c.choices[choice]}</b>
            <code>PPTX　16:9</code>
          </div>
          <Art src={img(page)} alt={c.choices[choice] + " · " + names[page]} />
          <div className="slide-pager">
            <Act
              label={t("上一页", "上一頁", "Previous slide", "前のページ")}
              click={() => setPage((page + 2) % 3)}
            >
              ←
            </Act>
            <span>
              {labels.sample} · {names[page]}　{page + 1} / 3
            </span>
            <Act
              label={t("下一页", "下一頁", "Next slide", "次のページ")}
              click={() => setPage((page + 1) % 3)}
            >
              →
            </Act>
          </div>
          <div className="slide-strip">
            {names.map((n, i) => (
              <Act
                key={i}
                className={page === i ? "current" : ""}
                label={n + " " + (i + 1)}
                click={() => setPage(i)}
              >
                <Art src={img(i)} />
                <small>0{i + 1}</small>
              </Act>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
