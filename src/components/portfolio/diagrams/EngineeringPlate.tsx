import { useEffect, useId, useRef, useState } from "react";
import type { ViewId } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { ViewCopy } from "../replicas/shared";
import { atlas, tr, type Edge, type Node, type NodeKind, type Port } from "./atlas";
import { chordComparison, implementation } from "./implementation";
import style from "./plate.module.css";

const types: Record<ViewId, string> = {
  logicduo: "数据流与聚合架构|資料流與聚合架構|Dataflow & Aggregation|データフローと集約構成",
  luojilongxia: "事件引擎与网关架构|事件引擎與閘道架構|Event Engine & Gateway|イベントエンジンと構成",
  forearena: "调度与多 Agent 架构|排程與多 Agent 架構|Scheduler & Multi-Agent|スケジューラと実行構成",
  councia: "多 Agent 研究与计分架构|多 Agent 研究與計分架構|Council & Scoring Arch.|合議・採点システム構成",
  video: "隔离渲染与交付管线|隔離算繪與交付管線|Isolated Render Pipeline|分離描画と納品パイプライン",
  cover: "检索与多模态编辑流|檢索與多模態編輯流|Retrieval & Edit Flow|検索と画像編集フロー",
  vibe: "模板资产与静态校验|範本資產與靜態校驗|Template & AST Gate|テンプレートと静的検証",
  chords: "双路音频推理架构|雙路音訊推論架構|Dual-Path Audio Arch.|並列音声推論アーキテクチャ",
  ppt: "OOXML 解析与质检流|OOXML 解析與質檢流|OOXML & QA Workflow|OOXML 解析と品質検査",
  genchi: "分布式采集与三库架构|分散式擷取與三庫架構|Distributed Ingest Arch.|分散収集と3DB分離構成",
};

const kindLabels: Record<NodeKind, string> = {
  input: "输入|輸入|Input|入力",
  process: "处理|處理|Process|処理",
  model: "模型 / AI|模型 / AI|Model / AI|モデル / AI",
  store: "存储|儲存|Store|保存",
  gate: "校验 / 路由|校驗 / 路由|Gate / Check|検証 / 制御",
  out: "产物 / 视图|產物 / 檢視|Output / UI|出力 / UI",
};

const kindPalette: Record<NodeKind, { fill: string; stroke: string; accent: string }> = {
  input: { fill: "#eef5fb", stroke: "#9ec2e0", accent: "#2c6aa0" },
  process: { fill: "#ffffff", stroke: "#c5d1d8", accent: "#476273" },
  model: { fill: "#f2effc", stroke: "#b8a9e3", accent: "#5b3fa6" },
  store: { fill: "#eef7f3", stroke: "#9dcbb8", accent: "#1f7a5a" },
  gate: { fill: "#fdf4eb", stroke: "#e0b894", accent: "#b5651d" },
  out: { fill: "#edf6f7", stroke: "#8ec3cb", accent: "#166d7c" },
};

function anchor(node: Node, port: Port): [number, number] {
  if (port === "L") return [node.x, node.y + node.h / 2];
  if (port === "R") return [node.x + node.w, node.y + node.h / 2];
  if (port === "T") return [node.x + node.w / 2, node.y];
  return [node.x + node.w / 2, node.y + node.h];
}

function buildOrthogonalPath(pts: [number, number][]): string {
  if (pts.length < 2) return "";
  if (pts.length === 2) return `M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]}`;
  const r = 7;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const dx1 = x1 - x0;
    const dy1 = y1 - y0;
    const dx2 = x2 - x1;
    const dy2 = y2 - y1;
    const len1 = Math.hypot(dx1, dy1);
    const len2 = Math.hypot(dx2, dy2);
    if (len1 < 1 || len2 < 1) {
      d += ` L ${x1} ${y1}`;
      continue;
    }
    const rad = Math.min(r, len1 / 2, len2 / 2);
    const px1 = x1 - (dx1 / len1) * rad;
    const py1 = y1 - (dy1 / len1) * rad;
    const px2 = x1 + (dx2 / len2) * rad;
    const py2 = y1 + (dy2 / len2) * rad;
    d += ` L ${px1.toFixed(1)} ${py1.toFixed(1)} Q ${x1} ${y1} ${px2.toFixed(1)} ${py2.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

function edgePoints(edge: Edge, nodes: Node[]): [number, number][] {
  const start = anchor(nodes[edge.a], edge.from);
  const end = anchor(nodes[edge.b], edge.to);
  const raw: [number, number][] = [start, ...(edge.bends ?? []), end];
  // Insert orthogonal elbow if a 2-point diagonal segment occurs
  if (raw.length === 2 && start[0] !== end[0] && start[1] !== end[1]) {
    if (edge.from === "R" || edge.from === "L") {
      if (edge.to === "T" || edge.to === "B") {
        return [start, [end[0], start[1]], end];
      }
      const midX = Math.round((start[0] + end[0]) / 2);
      return [start, [midX, start[1]], [midX, end[1]], end];
    } else {
      if (edge.to === "L" || edge.to === "R") {
        return [start, [start[0], end[1]], end];
      }
      const midY = Math.round((start[1] + end[1]) / 2);
      return [start, [start[0], midY], [end[0], midY], end];
    }
  }
  return raw;
}

function midpoint(pts: [number, number][]): [number, number] {
  let bestLen = -1;
  let best: [number, number] = pts[0];
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    if (len > bestLen) {
      bestLen = len;
      best = [
        Math.round((pts[i][0] + pts[i + 1][0]) / 2),
        Math.round((pts[i][1] + pts[i + 1][1]) / 2),
      ];
    }
  }
  return best;
}

function ZoomGlyph({ kind }: { kind: "fit" | "minus" | "plus" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="17"
      height="17"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d={
          kind === "fit"
            ? "M7 4H4v3m9-3h3v3M4 13v3h3m9-3v3h-3"
            : kind === "plus"
              ? "M4 10h12M10 4v12"
              : "M4 10h12"
        }
      />
    </svg>
  );
}

export default function EngineeringPlate({
  view,
  locale,
  steps,
}: {
  view: ViewId;
  locale: Locale;
  steps: ViewCopy["steps"];
}) {
  const s = atlas[view];
  const t = (w: string) => tr(w, locale);
  const svgRef = useRef<SVGSVGElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");

  const [selected, select] = useState(s.focus);
  const [touched, touch] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Auto-fit node labels & tags if a locale renders slightly wider than card bounds.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    for (const group of svg.querySelectorAll<SVGGElement>("g[data-node-id]")) {
      const card = group.querySelector<SVGRectElement>("rect[data-node-card]");
      if (!card) continue;
      const cardWidth = Number(card.getAttribute("width") ?? 0);
      const maxTextWidth = cardWidth - 22;
      if (maxTextWidth <= 0) continue;

      for (const selector of ["text[data-node-label]", "text[data-node-tag]"] as const) {
        const textEl = group.querySelector<SVGTextElement>(selector);
        if (!textEl) continue;
        textEl.style.fontSize = "";
        const box = textEl.getBBox();
        if (box.width > maxTextWidth) {
          const baseSize = parseFloat(getComputedStyle(textEl).fontSize) || 13;
          textEl.style.fontSize = `${((baseSize * maxTextWidth) / box.width).toFixed(2)}px`;
        }
      }
    }
  }, [view, locale]);

  const jump = (i: number) => {
    if (i < 0 || i >= s.nodes.length) return;
    select(i);
    touch(true);
    const node = svgRef.current?.getElementById(`node-${view}-n${i}`);
    const box = scroller.current;
    if (node && box) {
      const b = node.getBoundingClientRect();
      const r = box.getBoundingClientRect();
      box.scrollLeft += b.left + b.width / 2 - r.left - r.width / 2;
    }
  };

  const reset = () => {
    setZoom(1);
    touch(false);
    select(s.focus);
    if (scroller.current) scroller.current.scrollLeft = 0;
  };

  const selectedId = selected;
  const linkedNodes = new Set<number>([selectedId]);
  if (touched) {
    for (const edge of s.edges) {
      if (edge.a === selectedId || edge.b === selectedId) {
        linkedNodes.add(edge.a);
        linkedNodes.add(edge.b);
      }
    }
  }

  const activeKinds = Array.from(new Set(s.nodes.map((node) => node.kind)));
  const n = s.nodes[selected];
  const label = tr(n.label, locale);
  const detail = implementation[view][n.tag];

  const arrowId = `arrow-${uid}-${view}`;
  const arrowAccentId = `arrow-accent-${uid}-${view}`;
  const gridId = `grid-${uid}-${view}`;

  return (
    <figure data-engineering={view} data-engine="layered-svg" className={style.panel}>
      <figcaption>
        <p>{t(s.headline)}</p>
      </figcaption>
      <div className={style.shell}>
        <div className={style.bar}>
          <div>
            <i aria-hidden="true" style={{ background: s.tone }} />
            <small>ARCHITECTURE</small>
            <span>{t(types[view])}</span>
          </div>
          <div className={style.legendBar} aria-hidden="true">
            {activeKinds.map((kind) => {
              const p = kindPalette[kind];
              return (
                <span key={kind} className={style.legendItem}>
                  <span
                    className={style.legendSwatch}
                    style={{ background: p.fill, borderColor: p.stroke, borderLeftColor: p.accent }}
                  />
                  {t(kindLabels[kind])}
                </span>
              );
            })}
          </div>
          <div className={style.zoom}>
            {(["minus", "fit", "plus"] as const).map((k, i) => {
              const a = t(
                [
                  "缩小|縮小|Zoom out|縮小",
                  "全图|全圖|Fit entire diagram|全体表示",
                  "放大|放大|Zoom in|拡大",
                ][i],
              );
              return (
                <button
                  key={k}
                  type="button"
                  title={a}
                  aria-label={a}
                  data-zoom-action={k}
                  disabled={(k === "minus" && zoom === 0) || (k === "plus" && zoom === 3)}
                  onClick={() =>
                    k === "fit"
                      ? reset()
                      : setZoom((z) => Math.max(0, Math.min(3, z + (k === "plus" ? 1 : -1))))
                  }
                >
                  <ZoomGlyph kind={k} />
                </button>
              );
            })}
          </div>
        </div>

        <div ref={scroller} className={style.scroller} data-zoom={zoom} aria-label={t(types[view])}>
          <div className={style.canvas}>
            <svg
              ref={svgRef}
              className={style.archSvg}
              data-architecture-svg={view}
              data-theme="light"
              lang={locale}
              role="group"
              aria-label={t(types[view])}
              viewBox={`0 0 ${s.width} ${s.height}`}
            >
              <defs>
                <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.85" fill="#dde4e9" />
                </pattern>
                <marker
                  id={arrowId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#70828f" />
                </marker>
                <marker
                  id={arrowAccentId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={s.tone} />
                </marker>
              </defs>

              <rect
                data-svg-bg=""
                x="0"
                y="0"
                width={s.width}
                height={s.height}
                rx="8"
                fill="#fbfcfd"
              />
              <rect
                x="0"
                y="0"
                width={s.width}
                height={s.height}
                rx="8"
                fill={`url(#${gridId})`}
              />

              {/* Subsystem group containers */}
              <g data-layer="groups">
                {s.groups.map((grp, gi) => (
                  <g key={gi} data-group={gi}>
                    <rect
                      x={grp.x}
                      y={grp.y}
                      width={grp.w}
                      height={grp.h}
                      rx="10"
                      fill={grp.accent ? "#f1f5f8" : "#f6f8fa"}
                      fillOpacity={0.78}
                      stroke={grp.accent ? "#bccad4" : "#d4dde3"}
                      strokeWidth="1.2"
                      strokeDasharray={grp.accent ? undefined : "4 3"}
                    />
                    <text
                      x={grp.x + 12}
                      y={grp.y + 21}
                      fontSize="11"
                      fontWeight="600"
                      fill="#425460"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {t(grp.label)}
                    </text>
                  </g>
                ))}
              </g>

              {/* Edges */}
              <g data-layer="edges">
                {s.edges.map((edge, ei) => {
                  const pts = edgePoints(edge, s.nodes);
                  const d = buildOrthogonalPath(pts);
                  const isConnected = edge.a === selectedId || edge.b === selectedId;
                  const dimmed = touched && !isConnected;
                  const highlighted = touched && isConnected;
                  const isEmphasis = edge.style === "emphasis" || highlighted;
                  const strokeColor = isEmphasis ? s.tone : "#70828f";
                  const [lx, ly] = edge.labelPos ?? midpoint(pts);
                  const edgeText = edge.label ? t(edge.label) : "";
                  const pillW = Math.max(36, edgeText.length * 8.5 + 14);

                  return (
                    <g
                      key={ei}
                      data-edge={`${edge.a}-${edge.b}`}
                      data-edge-from={`n${edge.a}`}
                      data-edge-to={`n${edge.b}`}
                      data-dim={String(dimmed)}
                      style={{ opacity: dimmed ? 0.25 : 1, transition: "opacity 160ms ease" }}
                    >
                      <path
                        d={d}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={highlighted ? 2.2 : edge.style === "emphasis" ? 1.8 : 1.4}
                        strokeDasharray={edge.style === "dashed" ? "5 4" : undefined}
                        markerEnd={`url(#${isEmphasis ? arrowAccentId : arrowId})`}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {edgeText && (
                        <g transform={`translate(${lx}, ${ly})`}>
                          <rect
                            x={-pillW / 2}
                            y={-10}
                            width={pillW}
                            height={20}
                            rx="5"
                            fill="#fbfcfd"
                            stroke="#dce3e8"
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="3.5"
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="500"
                            fill={isEmphasis ? s.tone : "#4a5b66"}
                            fontFamily="system-ui, -apple-system, sans-serif"
                          >
                            {edgeText}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Nodes */}
              <g data-layer="nodes">
                {s.nodes.map((node, ni) => {
                  const palette = kindPalette[node.kind];
                  const isSelected = selected === ni;
                  const isPressed = (touched || isSelected) && isSelected;
                  const dimmed = touched && !linkedNodes.has(ni);

                  return (
                    <g
                      key={node.tag}
                      id={`node-${view}-n${ni}`}
                      data-node={ni}
                      data-node-id={`n${ni}`}
                      data-dim={String(dimmed)}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isPressed}
                      aria-label={tr(node.label, locale)}
                      className={style.svgNode}
                      style={{ opacity: dimmed ? 0.48 : 1 }}
                      onClick={() => {
                        select(ni);
                        touch(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          select(ni);
                          touch(true);
                        }
                      }}
                    >
                      <rect
                        data-node-card=""
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="8"
                        fill={palette.fill}
                        stroke={isSelected ? "#1b3544" : palette.stroke}
                        strokeWidth={isSelected ? 2.2 : 1.3}
                      />
                      <rect
                        x={node.x + 1}
                        y={node.y + 8}
                        width="4"
                        height={node.h - 16}
                        rx="2"
                        fill={palette.accent}
                      />
                      <text
                        data-node-tag=""
                        x={node.x + 14}
                        y={node.y + 22}
                        fontSize="9.5"
                        fontWeight="600"
                        letterSpacing="0.04em"
                        fill="#435460"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
                      >
                        {node.tag}
                      </text>
                      <text
                        data-node-label=""
                        x={node.x + 14}
                        y={node.y + 44}
                        fontSize="13"
                        fontWeight="600"
                        fill="#141e26"
                        fontFamily="system-ui, -apple-system, sans-serif"
                      >
                        {tr(node.label, locale)}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>
      </div>

      <p className={style.panHint}>
        {t(
          "点击图中节点或切换下方阶段，查看输入输出契约与技术栈细节。|點擊圖中節點或切換下方階段，查看輸入輸出契約與技術棧細節。|Select a node or stage to inspect its I/O contract and implementation stack.|図のノードまたは工程を選択すると、入出力仕様と技術スタックを確認できます。",
        )}
      </p>

      <div className={style.inspector}>
        <div
          className={style.stages}
          aria-label={t("工程步骤|工程步驟|Implementation stages|実装工程")}
        >
          {steps.map((step, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={n.stage === i}
              onClick={() => jump(s.nodes.findIndex((node) => node.stage === i))}
            >
              <small>0{i + 1}</small> {step.title}
            </button>
          ))}
        </div>

        <label className={style.nodePicker} data-fallback="false">
          {t("选择节点|選擇節點|Choose a node|ノードを選択")}
          <select value={selected} onChange={(e) => jump(Number(e.target.value))}>
            {s.nodes.map((node, i) => (
              <option key={node.tag} value={i}>
                {t(node.label)}
              </option>
            ))}
          </select>
        </label>

        <div
          className={style.note}
          data-stage={n.stage}
          data-note-for={n.tag}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className={style.noteHeader}>
            <strong>{label}</strong>
            <span className={style.stackBadge}>{detail.stack ?? n.tag}</span>
          </div>
          <div>
            <p>{t(detail.note)}</p>
            <dl className={style.signals}>
              <div>
                <dt>{t("输入|輸入|Input|入力")}</dt>
                <dd>{t(detail.input)}</dd>
              </div>
              <div>
                <dt>{t("输出|輸出|Output|出力")}</dt>
                <dd>{t(detail.output)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {view === "chords" && (
          <details className={style.comparison}>
            <summary>{t(chordComparison.title)}</summary>
            <p>{t(chordComparison.beats)}</p>
            <p>{t(chordComparison.midi)}</p>
          </details>
        )}
      </div>
    </figure>
  );
}
