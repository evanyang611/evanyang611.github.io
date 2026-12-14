import { useState } from "react";
import { Act, Art, Brand, Field, Nav, Pick, useDemo } from "./shared";
import { Glyph } from "./Glyph";
const chords = ["C", "Am", "F", "G"],
  colors = ["#a1d8bb", "#aad590", "#d9cc80", "#c28c84"];
function Notes({ track }: { track: number }) {
  const pitches = [
    [0, 4, 7, 4, 2, 5, 9, 5],
    [7, 9, 7, 4, 5, 4, 2, 4],
    [0, 0, 3, 3, 5, 5, 7, 7],
    [1, 8, 1, 5, 1, 8, 1, 6],
  ][track];
  return (
    <svg aria-hidden="true" viewBox="0 0 480 32" preserveAspectRatio="none">
      {Array.from({ length: 32 }, (_, i) => (
        <g key={i}>
          {(track === 0 ? [0, 3, 6] : [0]).map((n) => (
            <rect
              key={n}
              x={i * 15 + (track % 2) * 3}
              y={25 - ((pitches[i % 8] + n + (i > 15 ? 2 : 0)) % 16) * 1.4}
              width={track === 3 ? 4 : i % 4 === 0 ? 17 : 10}
              height={1.85}
              rx=".45"
              fill={colors[track]}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
export function ChordDesk() {
  const { copy: c, t, labels, choice } = useDemo();
  const [bar, setBar] = useState(0),
    [solo, setSolo] = useState<number | null>(null),
    [home, setHome] = useState(false);
  const tracks = [
    t("键盘", "鍵盤", "Keys", "鍵盤"),
    t("吉他", "吉他", "Guitar", "ギター"),
    t("贝斯", "貝斯", "Bass", "ベース"),
    t("鼓", "鼓", "Drums", "ドラム"),
  ];
  return (
    <div className="rp-chords">
      <div className="chord-nav">
        <Brand name={labels.brand} />
        <b>{c.name}</b>
        <Act click={() => setHome(!home)}>
          {home ? labels.sample : t("新建分析", "新增分析", "New analysis", "新規解析")} ＋
        </Act>
      </div>
      {home ? (
        <div className="chord-upload">
          <strong>{c.headline}</strong>
          <p>{c.lead}</p>
          <Act>
            <Glyph name="upload" />
            {c.field}
          </Act>
          <Act click={() => setHome(false)}>{labels.sample}　→</Act>
        </div>
      ) : (
        <>
          <div className="chord-transport">
            <div>
              <Act
                label={t("移到下一小节", "移至下一小節", "Step to next bar", "次の小節へ")}
                click={() => setBar((bar + 1) % 4)}
              >
                <Glyph name="play" />
              </Act>
              <span>
                <code>0:0{bar * 2}</code>
                <small>{labels.sample} · 4/4</small>
              </span>
            </div>
            <div className="chord-now">
              <small>{t("当前和弦", "目前和弦", "Current chord", "現在のコード")}</small>
              <b>{chords[bar]}</b>
              <i>{chords[(bar + 1) % 4]} →</i>
            </div>
            <div className="chord-views">
              {c.choices.map((s, i) => (
                <Pick key={s} i={i}>
                  {s}
                </Pick>
              ))}
            </div>
          </div>
          <div className="chord-sheet" data-score={choice === 2}>
            <div className="chord-ticks">
              <div>{t("小节", "小節", "Bar", "小節")}</div>
              {chords.map((s, i) => (
                <Act className={bar === i ? "current" : ""} key={s} click={() => setBar(i)}>
                  {i + 1}　{s}
                </Act>
              ))}
            </div>
            {choice === 0 && (
              <div className="original-mix">
                <small>{t("原曲", "原曲", "Original", "原曲")}</small>
                <svg aria-hidden="true" viewBox="0 0 480 25" preserveAspectRatio="none">
                  {Array.from({ length: 144 }, (_, i) => {
                    const h = 3 + Math.abs(Math.sin(i * 0.46) * Math.cos(i * 0.09)) * 20;
                    return <rect key={i} x={i * 3.33} y={(25 - h) / 2} width={2} height={h} />;
                  })}
                </svg>
              </div>
            )}
            {choice === 2 ? (
              <div className="chord-score">
                {chords.map((s, i) => (
                  <div key={s} data-current={bar === i}>
                    <b>{s}</b>
                    <svg viewBox="0 0 88 48" aria-hidden="true">
                      {[12, 18, 24, 30, 36].map((y) => (
                        <path key={y} d={"M2 " + y + "h84"} stroke="#8b908e" strokeWidth=".7" />
                      ))}
                      {[0, 1, 2].map((n) => (
                        <g key={n}>
                          <ellipse
                            cx={20 + n * 22}
                            cy={30 - ((i + n) % 4) * 3}
                            rx="4"
                            ry="3"
                            fill="#26352d"
                          />
                          <path
                            d={"M" + (24 + n * 22) + " " + (30 - ((i + n) % 4) * 3) + "v-16"}
                            stroke="#26352d"
                          />
                        </g>
                      ))}
                    </svg>
                  </div>
                ))}
              </div>
            ) : (
              <div className="piano-roll">
                <div className="playhead" style={{ left: "calc(23% + " + bar * 19.25 + "%)" }} />
                {tracks.map((s, i) => (
                  <div className="track" key={s} data-muted={solo !== null && solo !== i}>
                    <div>
                      <i style={{ background: colors[i] }} />
                      <b>{s}</b>
                      <Act
                        label={t("独奏", "獨奏", "Solo", "ソロ") + " " + s}
                        className={solo === i ? "solo" : ""}
                        click={() => setSolo(solo === i ? null : i)}
                      >
                        S
                      </Act>
                    </div>
                    <div>
                      <Notes track={i} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="chord-footer">
            <span>MP3　＋　MIDI × 4</span>
            <small>{labels.sample}　·　C / Am / F / G</small>
          </div>
        </>
      )}
    </div>
  );
}

export function Genchi() {
  const { copy: c, t, labels, choice } = useDemo();
  const [calendar, setCalendar] = useState(false);
  const events = [
      t("东京现场演出", "東京現場演出", "Tokyo live session", "東京ライブ"),
      t("巡演先行抽选", "巡演優先抽選", "Tour ticket lottery", "ツアー先行抽選"),
      t("大阪公演入金", "大阪公演入金", "Osaka payment window", "大阪公演の入金"),
    ],
    times = ["18:30", "12:00", "21:00"],
    days = ["07", "03", "01"];
  const ticket = (i: number) => (
    <Pick key={i} i={i} className={"gen-ticket ticket-" + i}>
      <span>
        <i />
        {c.choices[i]}
      </span>
      <b>{events[i]}</b>
      <em>
        {days[i]} <small>{t("天", "天", "days", "日")}</small>
      </em>
      <code>JST　{times[i]}</code>
    </Pick>
  );
  return (
    <div className="rp-genchi">
      <div className="gen-nav">
        <span className="gen-word">
          genchi.<em>news</em> <small>現地情報</small>
        </span>
        <Nav>
          <Act click={() => setCalendar(false)}>{c.nav[0]}</Act>
          <Act click={() => setCalendar(true)}>{c.nav[1]}</Act>
        </Nav>
      </div>
      {!calendar ? (
        <div className="gen-orbit">
          <div className="gen-main">
            <div className="gen-mascot">
              <Art src="/project-marks/genchi.webp" />
              <small>{labels.sample} · LIVE</small>
            </div>
            <strong>
              {t("下一次心动", "下一次心動", "See you", "次のときめきは")}
              <em>{t("现场见", "現場見", "at the next show", "現地で")}</em>
            </strong>
            <p>{c.lead}</p>
            <div className="gen-ask">
              <Field prompt={c.field} />
              <Act label={c.field}>↑</Act>
            </div>
            <small className="gen-selected">
              {c.choices[choice]}　·　{events[choice]}
            </small>
          </div>
          {events.map((_, i) => ticket(i))}
        </div>
      ) : (
        <div className="gen-calendar">
          <small>{labels.sample} · JST</small>
          <strong>{c.nav[1]}</strong>
          <div className="gen-week">
            {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((s, i) => (
              <div key={s} data-lit={[0, 2, 6][choice] === i}>
                <small>{s}</small>
                <b>0{i + 1}</b>
              </div>
            ))}
          </div>
          <div className="gen-agenda">{events.map((_, i) => ticket(i))}</div>
        </div>
      )}
      <div className="gen-bottom">
        <span>J-POP</span>
        <span>ANISONG</span>
        <span>JAPAN / ASIA</span>
        <Act click={() => setCalendar(!calendar)}>{calendar ? c.nav[0] : c.action} →</Act>
      </div>
    </div>
  );
}
