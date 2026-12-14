import { useState } from "react";
import { Act, Art, Brand, Field, Nav, Pick, useDemo } from "./shared";
import { Glyph } from "./Glyph";

export function LogicDuo() {
  const { copy: c, labels, t, choice } = useDemo();
  const [suggested, setSuggested] = useState(false);
  return (
    <div className="rp-lens">
      <div className="lens-account">
        <Nav />
        <span className="lens-series">
          <Art src="/project-marks/logicduo.svg" /> LogicDuo Series
        </span>
      </div>
      <div className="lens-center">
        <div className="lens-type">
          Logic<span>Duo</span>
        </div>
        <div className="lens-tag">{c.lead}</div>
        <label className="lens-search">
          <Glyph name="search" />
          <Field prompt={c.field} initial={suggested ? c.choices[choice] : ""} />
        </label>
        <Act className="lens-drop">
          <Glyph name="upload" />
          <b>{c.action}</b>
          <small>
            {t(
              "识别股票和基金，查看相关事件",
              "辨識股票和基金，查看相關事件",
              "Identify instruments and explore their events",
              "株式・ファンドを識別し、関連イベントを確認",
            )}
          </small>
        </Act>
      </div>
      <div className="lens-prompt">
        <small>✧　{t("小提示", "小提示", "Quick tip", "検索のヒント")}</small>
        <b>
          {t(
            "不知道查什么？",
            "想先查些什麼？",
            "Looking for a starting point?",
            "何を調べますか？",
          )}
        </b>
        <p>
          {t(
            "试试这些市场话题",
            "試試這些市場話題",
            "Try a market topic",
            "市場のトピックから探す",
          )}
        </p>
        {c.choices.map((s, i) => (
          <Pick key={s} i={i} after={() => setSuggested(true)}>
            {s}
            <span>↗</span>
          </Pick>
        ))}
        <small>{labels.sample}</small>
      </div>
    </div>
  );
}

const endpoints = ["recent-events", "instrument-events", "instrument-daily-bars"];
export function EventJournal() {
  const { copy: c, t, choice, labels } = useDemo();
  const [opened, setOpened] = useState(false);
  const stages = [
    t("新闻与公告", "新聞與公告", "News and filings", "報道と開示"),
    t("提取、归并、关联", "擷取、合併、關聯", "Extract, merge, link", "抽出・統合・関連付け"),
    t("事件、标的、时间", "事件、標的、時間", "Events, assets, time", "イベント・銘柄・日時"),
  ];
  return (
    <div className="rp-journal">
      <div className="journal-nav">
        <Brand />
        <Nav />
      </div>
      <div className="journal-column">
        <small className="journal-kicker">EVENT API　/　RESEARCH NOTES</small>
        <strong className="journal-title">{c.headline}</strong>
        <p className="journal-deck">
          {t(
            "从新闻直觉到可验证的量化研究",
            "從新聞直覺到可驗證的量化研究",
            "From a news headline to a testable research question",
            "ニュースの直感から、検証できる定量分析へ",
          )}
        </p>
        <p className="journal-abstract">{c.lead}</p>
        <small>API v1.0　·　2026.08</small>
      </div>
      <div className="journal-figure">
        {stages.map((s, i) => (
          <div key={s}>
            <small>{["INPUT", "EVENT ENGINE", "OUTPUT"][i]}</small>
            <b>{s}</b>
          </div>
        ))}
      </div>
      <div className="journal-column journal-caption">Fig. 01　 {c.lead}</div>
      <div className="journal-api">
        <div>
          <b>{t("查询接口", "查詢介面", "Query endpoints", "照会エンドポイント")}</b>
          <Act click={() => setOpened(!opened)}>
            {c.action} {opened ? "−" : "+"}
          </Act>
        </div>
        <div className="journal-tabs">
          {c.choices.map((x, i) => (
            <Pick key={x} i={i} after={() => setOpened(true)}>
              {x}
            </Pick>
          ))}
        </div>
        <code>GET　/api/v1/{endpoints[choice]}</code>
        {opened && (
          <pre>
            {labels.sample} · JSON{"\n"}
            {
              [
                '{ "events": [], "has_more": false }',
                '{ "instrument_id": "cn:SZSE.300750",\n  "events": [] }',
                '{ "instrument_id": "cn:SZSE.300750",\n  "bars": [] }',
              ][choice]
            }
          </pre>
        )}
      </div>
    </div>
  );
}

export function ForeArena() {
  const { copy: c, t, labels, choice } = useDemo();
  const symbols = ["GC=F", "BZ=F", "BTC-USD"],
    votes = [
      [4, 8, 2],
      [8, 4, 2],
      [5, 6, 3],
    ][choice];
  const names = [
    t("偏多", "偏多", "Bullish", "強気"),
    t("中性", "中性", "Neutral", "中立"),
    t("防守", "防守", "Defensive", "慎重"),
  ];
  return (
    <div className="rp-fore">
      <div className="fore-nav">
        <Brand />
        <Nav />
        <span>Research</span>
      </div>
      <div className="fore-grid">
        <div className="fore-pitch">
          <small>
            <i />{" "}
            {t(
              "定时多 Agent 投研简报",
              "定時多 Agent 投研簡報",
              "Scheduled multi-agent briefings",
              "複数 Agent による定期調査",
            )}
          </small>
          <strong>{c.headline}</strong>
          <p>{c.lead}</p>
          <Act>{c.action} ↗</Act>
        </div>
        <div className="fore-stack">
          <div className="fore-report">
            <div className="fore-edition">
              {labels.sample}
              <span>W + 1</span>
            </div>
            <b>
              {c.choices[choice]} <code>{symbols[choice]}</code>
            </b>
            <div className="fore-rule" />
            <div className="fore-items">
              {c.details.map((x, i) => (
                <span key={x}>
                  <i>0{i + 1}</i>
                  {x}
                </span>
              ))}
            </div>
            <small>
              {t(
                "各 Agent 的仓位倾向",
                "各 Agent 的部位傾向",
                "Distribution of agent positions",
                "Agent 別の見通し",
              )}
            </small>
            <div className="fore-meter">
              {votes.map((n, i) => (
                <i key={i} style={{ flex: n }} />
              ))}
            </div>
            <div className="fore-legend">
              {votes.map((n, i) => (
                <span key={i}>
                  {names[i]} {n}
                </span>
              ))}
            </div>
          </div>
          <div className="fore-pager">
            {symbols.map((s, i) => (
              <Pick key={s} i={i}>
                {s}
              </Pick>
            ))}
          </div>
        </div>
      </div>
      <div className="fore-foot">
        <span>01　{c.field}</span>
        <span>02　{t("设定频率", "設定頻率", "Set cadence", "頻度を設定")}</span>
        <span>03　{t("阅读简报", "閱讀簡報", "Read briefing", "レポートを読む")}</span>
      </div>
    </div>
  );
}

const agents = [
  ["openai", "GPT"],
  ["claude-color", "Claude"],
  ["deepseek-color", "DeepSeek"],
  ["gemini-color", "Gemini"],
  ["qwen-color", "Qwen"],
  ["mistral-color", "Mistral"],
];
export function Councia() {
  const { copy: c, choice, t, labels } = useDemo();
  const qs = [
    t(
      "为什么同一条消息会引出不同判断？",
      "為什麼同一則消息會引出不同判斷？",
      "Why do agents disagree on the same evidence?",
      "同じ根拠でも見解が分かれるのはなぜ？",
    ),
    t(
      "哪些证据会改变研究结论？",
      "哪些證據會改變研究結論？",
      "What evidence would change the conclusion?",
      "どの根拠が結論を変えるのか？",
    ),
    t(
      "哪种结果可以在截止日验证？",
      "哪種結果可以在截止日驗證？",
      "Which outcome can be resolved at the deadline?",
      "期限時にどの結果を検証できるか？",
    ),
  ];
  return (
    <div className="rp-council">
      <div className="council-nav">
        <Brand name="COUNCIA" />
        <Nav />
      </div>
      <div className="council-ask">
        <div className="council-title">
          {t("为重要问题", "為重要問題", "AI councils for", "大切な問いに、")}
          <strong>
            {t(
              "汇聚 AI 集体智慧",
              "匯聚 AI 集體智慧",
              "questions that matter.",
              "AI の知見を集める。",
            )}
          </strong>
        </div>
        <p>{c.lead}</p>
        <div className="council-compose">
          <Glyph name="search" />
          <Field prompt={c.field} />
          <Act>{t("提问", "提問", "Ask", "質問")} ↗</Act>
        </div>
        <div className="agent-line">
          {agents.map(([f, n]) => (
            <span key={f}>
              <Art src={"/work-samples/agents/" + f + ".svg"} />
              {n}
            </span>
          ))}
        </div>
      </div>
      <div className="council-library">
        <div className="council-heading">
          <b>{c.nav[1]}</b>
          <small>{labels.sample}</small>
        </div>
        <div className="council-filters">
          {c.choices.map((x, i) => (
            <Pick key={x} i={i}>
              {x}
            </Pick>
          ))}
        </div>
        <div className="council-row">
          <span className="council-question-mark">Q</span>
          <div>
            <small>{c.choices[choice]}</small>
            <strong>{qs[choice]}</strong>
            <span className="council-seats">
              {agents.slice(choice, choice + 3).map(([f, n]) => (
                <Art key={f} alt={n} src={"/work-samples/agents/" + f + ".svg"} />
              ))}{" "}
              <small>3 Agents</small>
            </span>
          </div>
          <Act label={c.action}>↗</Act>
        </div>
      </div>
    </div>
  );
}
