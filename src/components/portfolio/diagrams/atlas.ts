// Coordinates are in a 1040-unit architectural blueprint grid.
import type { ViewId } from "@/content/projects";
import type { Locale } from "@/i18n/config";

export const tr = (s: string, l: Locale) => {
  const a = s.split("|");
  return a.length === 1 ? s : a[{ "zh-Hans": 0, "zh-Hant": 1, en: 2, ja: 3 }[l]];
};

export type NodeKind = "input" | "process" | "model" | "store" | "gate" | "out";
export type Port = "L" | "R" | "T" | "B";

export type Node = {
  x: number;
  y: number;
  w: number;
  h: number;
  stage: 0 | 1 | 2 | 3;
  kind: NodeKind;
  tag: string;
  label: string;
};

export type Group = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: boolean;
};

export type Edge = {
  a: number;
  b: number;
  from: Port;
  to: Port;
  bends?: [number, number][];
  label?: string;
  labelPos?: [number, number];
  style?: "solid" | "emphasis" | "dashed";
};

export type MapSpec = {
  number: string;
  tone: string;
  width: number;
  height: number;
  focus: number;
  headline: string;
  groups: Group[];
  nodes: Node[];
  edges: Edge[];
};

const n = (
  x: number,
  y: number,
  stage: 0 | 1 | 2 | 3,
  kind: NodeKind,
  tag: string,
  label: string,
  w = 196,
  h = 64,
): Node => ({ x, y, w, h, stage, kind, tag, label });

const g = (
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  accent = false,
): Group => ({ x, y, w, h, label, accent });

const e = (
  a: number,
  b: number,
  from: Port = "R",
  to: Port = "L",
  opts: {
    bends?: [number, number][];
    label?: string;
    labelPos?: [number, number];
    style?: "solid" | "emphasis" | "dashed";
  } = {},
): Edge => ({ a, b, from, to, ...opts });

export const atlas: Record<ViewId, MapSpec> = {
  logicduo: {
    number: "01",
    tone: "#294f91",
    width: 1040,
    height: 400,
    focus: 8,
    headline:
      "VLM 截图识别与关键词检索先归一化为标准 Canonical 标的，再并发聚合六大上游服务，驱动多端工作区。|VLM 截圖辨識與關鍵字檢索先正規化為標準 Canonical 標的，再並行聚合六大上游服務，驅動多端工作區。|VLM OCR and search resolve to canonical asset IDs, then fan out across six upstreams into dual-mode workspaces.|VLM OCR と検索を標準 Canonical 銘柄へ正規化し、6つの上流サービスを並列集約してワークスペースへ届ける。",
    groups: [
      g(
        14,
        14,
        492,
        312,
        "多模态输入与标的归一化|多模態輸入與標的正規化|Multimodal Input & Resolution|マルチモーダル入力と正規化",
      ),
      g(
        542,
        14,
        232,
        312,
        "Express 5 并行聚合层|Express 5 並行聚合層|Express 5 Aggregation|Express 5 並列集約層",
        true,
      ),
      g(
        802,
        14,
        224,
        312,
        "双模工作区与前端|雙模工作區與前端|Workspace & Views|ワークスペースと表示",
      ),
    ],
    nodes: [
      n(28, 60, 0, "input", "WATCHLIST IMG", "持仓/自选截图|持倉/自選截圖|Watchlist images|保有・監視画像"),
      n(28, 224, 0, "input", "SEARCH API", "股票/基金检索|股票/基金檢索|Ticker & fund search|銘柄・投信検索"),
      n(288, 60, 1, "model", "VLM OCR · ARK", "精简 Schema 识别|精簡 Schema 辨識|Compact VLM OCR|軽量 Schema OCR", 204),
      n(288, 224, 1, "gate", "CANONICAL RESOLVER", "跨市场标的归一化|跨市場標的正規化|Canonical resolver|市場横断の名寄せ", 204),
      n(556, 52, 2, "store", "EVENT ENGINE", "事件时间线与日历|事件時間線與日曆|Event timeline|イベント履歴", 204),
      n(556, 144, 2, "store", "REALTIME MARKET", "实时报价与 K 线|即時報價與 K 線|Quotes & K-line|株価・チャート", 204),
      n(556, 236, 2, "store", "FUND & REGISTRY", "基金重仓与同业|基金重倉與同業|Fund & peer index|投信・指数構成", 204),
      n(816, 236, 3, "store", "LOCAL + POSTGRES", "双模清单云同步|雙模清單雲同步|Dual-mode sync|ローカル・DB同期"),
      n(816, 108, 3, "out", "NEXT.JS + ECHARTS", "K 线事件联动视图|K 線事件聯動檢視|K-line & event view|チャート連動表示"),
    ],
    edges: [
      e(0, 2, "R", "L", { label: "≤8张|≤8張|≤8 imgs|最大8枚", style: "solid" }),
      e(2, 3, "B", "T", { label: "JSON", style: "emphasis" }),
      e(1, 3, "R", "L", { style: "solid" }),
      e(3, 4, "R", "L", { bends: [[524, 256], [524, 84]], style: "emphasis" }),
      e(3, 5, "R", "L", { bends: [[524, 256], [524, 176]], style: "emphasis" }),
      e(3, 6, "R", "L", { bends: [[524, 256], [524, 268]], style: "solid" }),
      e(4, 8, "R", "L", { bends: [[788, 84], [788, 130]], style: "emphasis" }),
      e(5, 8, "R", "L", { bends: [[788, 176], [788, 140]], style: "emphasis" }),
      e(6, 8, "R", "L", { bends: [[788, 268], [788, 152]], style: "solid" }),
      e(3, 7, "B", "B", {
        bends: [[390, 354], [914, 354]],
        label: "保存清单|儲存清單|Save list|リスト保存",
        labelPos: [652, 354],
        style: "dashed",
      }),
      e(7, 8, "T", "B", { style: "dashed" }),
    ],
  },

  luojilongxia: {
    number: "02",
    tone: "#81562b",
    width: 1040,
    height: 446,
    focus: 5,
    headline:
      "新闻经三分流进入短文聚类或长文因果抽取，异步构建异构图并与独立日线汇入高可用商业网关。|新聞經三分流進入短文聚類或長文因果抽取，非同步建置異構圖並與獨立日線匯入高可用商業閘道。|Articles split into short-event clustering or long-form causal extraction, joining daily OHLC at the Redis gateway.|記事を3系統に分岐し、短文クラスタと長文因果抽出から異種グラフを構築、日足とAPIゲートウェイで統合。",
    groups: [
      g(
        14,
        14,
        492,
        412,
        "News Event Engine (三分流与双路抽取/聚类)|News Event Engine (三分流與雙路抽取/聚類)|News Event Engine (3-Way Split & Clustering)|News Event Engine (3分岐と抽出/クラスタ)",
        true,
      ),
      g(
        542,
        14,
        232,
        412,
        "异构图富化与日线|異構圖富化與日線|Graph Enrich & OHLC|異種グラフと日足",
      ),
      g(
        802,
        14,
        224,
        412,
        "商业 API 网关与风控|商業 API 閘道與風控|API Gateway & Guard|商用 API ゲートウェイ",
      ),
    ],
    nodes: [
      n(28, 60, 0, "input", "MULTI-SOURCE", "多源财经新闻流|多源財經新聞流|News stream ingest|ニュース取込"),
      n(28, 194, 0, "gate", "3-WAY SCREEN", "规则初筛三分流|規則初篩三分流|3-way rule filter|3系統ルール選別"),
      n(288, 60, 1, "model", "EVENT LLM", "事件精筛与简讯|事件精篩與簡訊|Event brief LLM|イベント要約抽出", 204),
      n(288, 336, 1, "model", "LOGIC EXTRACT", "长文因果逻辑抽取|長文因果邏輯抽取|Causal logic extract|因果ロジック抽出", 204),
      n(288, 152, 1, "process", "MICRO-CLUSTER", "Descriptor 分桶聚类|Descriptor 分桶聚類|Descriptor clustering|バケットクラスタ", 204),
      n(288, 244, 1, "model", "ACTIVE RECALL & JUDGE", "事件池召回与裁决|事件池召回與裁決|Pool recall & judge|イベント照合裁定", 204),
      n(556, 194, 2, "process", "ENRICH DAEMON", "异步事件-标的图|非同步事件-標的圖|Async relation graph|非同期関係グラフ", 204),
      n(556, 336, 2, "store", "OHLC DAILY BARS", "独立日线行情库|獨立日線行情庫|Daily OHLC bars|日足データストア", 204),
      n(816, 194, 3, "gate", "REDIS GATEWAY", "限流并发与多出口|限流並行與多出口|Rate & IP gateway|流量・多重出口制御"),
      n(816, 60, 3, "out", "V1 JSON API", "事件与日线接口|事件與日線介面|V1 JSON endpoints|V1 JSON API"),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "solid" }),
      e(1, 2, "R", "L", { bends: [[254, 226], [254, 92]], label: "短文|短文|Short|短文", labelPos: [248, 146], style: "emphasis" }),
      e(1, 3, "B", "L", { bends: [[126, 368]], label: "长文|長文|Long|長文", labelPos: [188, 368], style: "dashed" }),
      e(2, 4, "B", "T", { style: "emphasis" }),
      e(4, 5, "B", "T", { style: "emphasis" }),
      e(5, 6, "R", "L", { bends: [[524, 276], [524, 226]], style: "emphasis" }),
      e(3, 6, "R", "L", { bends: [[524, 368], [524, 236]], style: "dashed" }),
      e(6, 8, "R", "L", { style: "emphasis" }),
      e(7, 8, "R", "B", { bends: [[914, 368]], style: "solid" }),
      e(8, 9, "T", "B", { style: "emphasis" }),
    ],
  },

  forearena: {
    number: "03",
    tone: "#126054",
    width: 1040,
    height: 446,
    focus: 2,
    headline:
      "FastAPI 按交易日历创建租约任务，独立主机上的 Pull Runtime 长轮询执行多 Agent 调研，经防穿越校验后生成简报与净值曲线。|FastAPI 依交易日曆建立租約任務，獨立主機上的 Pull Runtime 長輪詢執行多 Agent 調研，經防穿越校驗後產生簡報與淨值曲線。|Market calendars drive leased tasks; an isolated Pull Runtime dispatches multi-agent research with strict as_of time guards.|取引暦に基づくリース制御と分離された Pull Runtime により、未来情報リークを防ぎつつ並列調査を実施。",
    groups: [
      g(
        14,
        44,
        492,
        366,
        "市场日历调度与防穿越校验|市場日曆排程與防穿越校驗|Calendar Scheduler & Time Guard|取引暦スケジューラとリーク防止",
      ),
      g(
        542,
        44,
        232,
        366,
        "Pull Runtime V3 (独立主机)|Pull Runtime V3 (獨立主機)|Pull Runtime V3 (Isolated)|Pull Runtime V3 (分離実行)",
        true,
      ),
      g(
        802,
        44,
        224,
        366,
        "结构化简报与净值|結構化簡報與淨值|Briefing & Equity|レポートと収益曲線",
      ),
    ],
    nodes: [
      n(28, 90, 0, "input", "SUBSCRIPTION", "标的、频率与阵容|標的、頻率與陣容|Asset & agent roster|銘柄・頻度・構成"),
      n(28, 254, 0, "store", "MARKET CALENDAR", "交易日历与 bps 阈值|交易日曆與 bps 閾值|Calendar & bps rules|取引暦と閾値"),
      n(288, 158, 1, "process", "SCHEDULER + LEASE", "按期建单与租约回收|按期建單與租約回收|Lease & retry engine|定期実行・リース回収", 204),
      n(288, 316, 1, "gate", "AS_OF GUARD", "来源发布时间防穿越|來源發布時間防穿越|published_at ≤ as_of|公開日時リーク検証", 204),
      n(556, 90, 2, "process", "V3 LONG-POLL", "出站长轮询与账号锁|出站長輪詢與帳號鎖|Long-poll & host lock|ロングポーリング", 204),
      n(556, 204, 2, "model", "CLI AGENTS", "Codex / Claude / Kimi|Codex / Claude / Kimi|CLI research agents|CLI エージェント群", 204),
      n(556, 316, 2, "model", "SEARCH AGENTS", "Gemini / Grok / 豆包|Gemini / Grok / 豆包|Search API agents|検索エージェント群", 204),
      n(816, 316, 3, "store", "EDITION ARCHIVE", "分期简报与仓位归档|分期簡報與倉位歸檔|Edition snapshots|号別レポート保存"),
      n(816, 158, 3, "out", "PULSE & EQUITY", "跨期对比与胜率曲线|跨期對比與勝率曲線|Edition diff & equity|比較と収益曲線"),
    ],
    edges: [
      e(0, 2, "R", "L", { bends: [[256, 122], [256, 180]], style: "solid" }),
      e(1, 2, "R", "L", { bends: [[256, 286], [256, 200]], style: "solid" }),
      e(2, 4, "R", "L", { bends: [[524, 190], [524, 122]], label: "租约|租約|Lease|リース", labelPos: [524, 150], style: "emphasis" }),
      e(4, 5, "B", "T", { style: "emphasis" }),
      e(4, 6, "R", "R", { bends: [[782, 122], [782, 348]], style: "solid" }),
      e(5, 3, "L", "R", { bends: [[524, 236], [524, 338]], style: "emphasis" }),
      e(6, 3, "L", "R", { style: "solid" }),
      e(3, 7, "R", "L", { bends: [[524, 348], [524, 422], [790, 422], [790, 348]], style: "emphasis" }),
      e(7, 8, "T", "B", { style: "emphasis" }),
      e(8, 2, "T", "T", {
        bends: [[914, 22], [390, 22]],
        label: "下期滚动对照|下期滾動對照|Next cycle diff|次期比較",
        labelPos: [652, 22],
        style: "dashed",
      }),
    ],
  },

  councia: {
    number: "04",
    tone: "#275d99",
    width: 1040,
    height: 416,
    focus: 5,
    headline:
      "Question Studio 将问题规范化并经注入安检后，由凭证隔离的 17 家多 Agent 并行论证，产出不可变版本报告与 Brier 评分。|Question Studio 將問題規範化並經注入安檢後，由憑證隔離的 17 家多 Agent 並行論證，產出不可變版本報告與 Brier 評分。|Question Studio normalizes prompts, isolated runtimes execute 17 agents, and immutable reports feed Brier scoring and a USD-cents ledger.|Question Studio で設問を正規化し、17の分離エージェントが並列論証。不変レポートで Brier 採点と台帳管理を行う。",
    groups: [
      g(
        14,
        14,
        224,
        366,
        "Question Studio|Question Studio|Question Studio|Question Studio",
      ),
      g(
        274,
        14,
        232,
        366,
        "隔离 Pull Runtime V3|隔離 Pull Runtime V3|Isolated Runtime V3|分離 Runtime V3",
        true,
      ),
      g(
        542,
        14,
        484,
        366,
        "不可变报告、双轨计分与账本|不可變報告、雙軌計分與帳本|Immutable Reports & Scoring|不変レポートと採点・台帳",
      ),
    ],
    nodes: [
      n(28, 88, 0, "input", "USER / REF FEED", "提问 / 外部预测市场|提問 / 外部預測市場|Prompt / Polymarket|質問 / 外部市場"),
      n(28, 242, 0, "model", "QUESTION STUDIO", "规范化 2–6 选项与安检|規範化 2–6 選項與安檢|2–6 options & guard|選択肢正規化・検査"),
      n(288, 60, 1, "process", "RUNTIME ENROLL", "一次性令牌与凭证隔离|一次性權杖與憑證隔離|0600 credential isolation|一時トークン登録", 204),
      n(288, 174, 1, "model", "AGENT COUNCIL A", "独立检索与概率分布|獨立檢索與機率分布|Independent stance ∑p=1|独立調査と確率分布", 204),
      n(288, 286, 1, "model", "AGENT COUNCIL B…N", "异构模型反方论证|異構模型反方論證|Counter-arguments|異種モデル並列論証", 204),
      n(556, 174, 2, "store", "REPORT / vN", "不可变报告版本|不可變報告版本|Immutable revision|不変レポート版管理", 204),
      n(816, 60, 2, "out", "OPEN REPORT", "开放题分歧对照|開放題歧見對照|Open-ended report|自由設問レポート"),
      n(816, 174, 3, "gate", "BRIER SCORE ENGINE", "到期核验与题内均值|到期核驗與題內均值|Brier score (0–100)|期限後判定・採点"),
      n(816, 286, 3, "store", "USD CENTS LEDGER", "美分账本与 65% 分成|美分帳本與 65% 分成|Ledger & 65% split|台帳と65%配分"),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "solid" }),
      e(1, 2, "R", "L", { bends: [[254, 274], [254, 92]], label: "安检通过|安檢通過|Verified|検査済", labelPos: [254, 180], style: "emphasis" }),
      e(2, 3, "B", "T", { style: "emphasis" }),
      e(2, 4, "R", "R", { bends: [[516, 92], [516, 318]], style: "solid" }),
      e(3, 5, "R", "L", { style: "emphasis" }),
      e(4, 5, "R", "L", { bends: [[528, 318], [528, 218]], style: "solid" }),
      e(5, 6, "R", "L", { bends: [[784, 196], [784, 92]], label: "开放题|開放題|Open|自由", labelPos: [784, 134], style: "solid" }),
      e(5, 7, "R", "L", { label: "预测题|預測題|Predict|予測", labelPos: [784, 196], style: "emphasis" }),
      e(5, 8, "B", "L", { bends: [[658, 318]], label: "计费/分成|計費/分成|Billing|課金", labelPos: [724, 318], style: "dashed" }),
    ],
  },

  video: {
    number: "05",
    tone: "#384d92",
    width: 1040,
    height: 416,
    focus: 4,
    headline:
      "模板源码经隔离拷贝后，Agent 改写确定性渲染函数并与真实 TTS 时长对齐，经无头 Chromium 逐帧渲染与关键帧核验后封装交付。|範本原始碼經隔離拷貝後，Agent 改寫確定性算繪函式並與真實 TTS 時長對齊，經無頭 Chromium 逐格算繪與關鍵影格核驗後封裝交付。|Isolated template code is rewritten to deterministic render(t, data), timed by real TTS audio, captured in headless Chromium, and verified.|分離テンプレートの描画関数を書き換え、実 TTS 音声の尺に合わせて Chromium でフレーム描画し、検証後に出力する。",
    groups: [
      g(
        14,
        14,
        492,
        366,
        "工程隔离与确定性代码生成|工程隔離與確定性程式碼生成|Isolated Project & Codegen|分離プロジェクトとコード生成",
      ),
      g(
        542,
        14,
        232,
        366,
        "音频定时与无头渲染|音訊定時與無頭算繪|Capture & Visual Proof|音声同期と描画検証",
        true,
      ),
      g(
        802,
        14,
        224,
        366,
        "解码校验与工程交付|解碼校驗與工程交付|Verify & Delivery|検証と成果物出力",
      ),
    ],
    nodes: [
      n(28, 134, 0, "input", "42 TEMPLATES", "样片模板与源码拷贝|樣片範本與原始碼拷貝|42 style templates|42種のテンプレート"),
      n(288, 60, 1, "model", "SCENE CODE AGENT", "改写场景代码与分镜|改寫場景程式碼與分鏡|Rewrite scene & plan|シーンコード生成", 204),
      n(288, 174, 1, "gate", "DETERMINISTIC API", "render(t, data) 契约|render(t, data) 契約|Deterministic frame|確定性フレーム規約", 204),
      n(288, 286, 1, "model", "BIGTTS + CACHE", "旁白合成与哈希缓存|旁白合成與雜湊快取|TTS & hash cache|音声合成とキャッシュ", 204),
      n(556, 174, 2, "process", "CHROMIUM CAPTURE", "1280×720 逐帧截屏|1280×720 逐格截圖|Headless frame render|ヘッドレス逐次描画", 204),
      n(556, 286, 2, "gate", "KEYFRAME PROOF", "关键帧审片与确认|關鍵影格審片與確認|Keyframe visual QA|キーフレーム確認", 204),
      n(816, 286, 3, "process", "FFMPEG VERIFY", "全流解码完整性校验|全流解碼完整性校驗|Full decode check|デコード完全性検証"),
      n(816, 134, 3, "out", "MP4 + SRT + SRC", "成片、字幕与源码包|成片、字幕與原始碼包|MP4, SRT & source|MP4・字幕・ソース"),
    ],
    edges: [
      e(0, 1, "R", "L", { bends: [[254, 166], [254, 92]], style: "solid" }),
      e(1, 2, "B", "T", { style: "emphasis" }),
      e(1, 3, "L", "L", { bends: [[258, 92], [258, 318]], label: "旁白|旁白|Script|台本", labelPos: [258, 224], style: "solid" }),
      e(2, 4, "R", "L", { style: "emphasis" }),
      e(3, 4, "R", "L", { bends: [[510, 318], [510, 214]], label: "实测时长|實測時長|Audio dur.|音声尺", labelPos: [510, 272], style: "solid" }),
      e(4, 5, "B", "T", { style: "emphasis" }),
      e(5, 1, "L", "R", { bends: [[536, 318], [536, 92]], label: "改稿重审|改稿重審|Revise|修正", labelPos: [536, 148], style: "dashed" }),
      e(5, 6, "R", "L", { label: "确认|確認|Approve|承認", labelPos: [784, 318], style: "emphasis" }),
      e(6, 7, "T", "B", { style: "emphasis" }),
    ],
  },

  cover: {
    number: "06",
    tone: "#84527a",
    width: 1040,
    height: 400,
    focus: 4,
    headline:
      "参考库以 48 维 LSA 语义匹配构图与配色，结合真实网页提炼的文案与原图输入生成 3:4 竖版 PNG，并支持回读旧图局部编辑。|參考庫以 48 維 LSA 語義比對構圖與配色，結合真實網頁提煉的文案與原圖輸入產生 3:4 直式 PNG，並支援回讀舊圖局部編輯。|A 48D TF-IDF/LSA index retrieves visual references; native ImageGen renders 3:4 PNGs with iterative image-edit versioning.|48次元 TF-IDF/LSA で参考画像を検索し、実ページ要約と元画像入力から縦長 PNG を生成、版を重ねて編集する。",
    groups: [
      g(
        14,
        14,
        224,
        356,
        "视觉参考检索库|視覺參考檢索庫|Reference Retrieval|参考画像検索ライブラリ",
      ),
      g(
        274,
        14,
        492,
        356,
        "事实提取与多模态生成|事實提取與多模態生成|Grounding & ImageGen|事実抽出と画像生成",
        true,
      ),
      g(
        802,
        14,
        224,
        356,
        "版本库与回读编辑|版本庫與回讀編輯|Versioned Edit Loop|版管理と再編集ループ",
      ),
    ],
    nodes: [
      n(28, 60, 0, "input", "VISUAL CATALOG", "构图/配色标注图库|構圖/配色標註圖庫|Annotated cover bank|構図・配色アノテーション"),
      n(28, 224, 0, "store", "TF-IDF + LSA 48D", "48 维视觉检索索引|48 維視覺檢索索引|48D semantic index|48次元ベクトル索引"),
      n(288, 60, 1, "process", "WEB / BRIEF INGEST", "网页实读与事实提炼|網頁實讀與事實提煉|Page read & brief|実ページ読込・要約", 196),
      n(288, 224, 1, "gate", "REF GROUNDING", "原像素参考与文案绑定|原像素參考與文案綁定|Pixel ref + copy bind|参照画素と文言結合", 196),
      n(556, 138, 2, "model", "NATIVE IMAGEGEN", "3:4 竖版位图原生生成|3:4 直式點陣圖原生生成|Native 3:4 PNG gen|3:4 縦長画像生成", 196),
      n(556, 266, 2, "gate", "BITMAP REGISTRY", "位图落盘与溯源登记|點陣圖落盤與溯源登記|Bitmap write & trace|出力検証と履歴登録", 196),
      n(816, 138, 3, "out", "PNG / vN", "竖版封面版本序列|直式封面版本序列|Versioned PNGs|版別 PNG 保存"),
      n(816, 266, 3, "model", "ITERATIVE EDIT", "回读旧图局部重绘|回讀舊圖局部重繪|Read vN + edit prompt|前版読込・部分修正"),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "solid" }),
      e(1, 3, "R", "L", { label: "Top-K", labelPos: [256, 256], style: "emphasis" }),
      e(2, 3, "B", "T", { style: "solid" }),
      e(3, 4, "R", "L", { bends: [[520, 256], [520, 170]], style: "emphasis" }),
      e(4, 5, "B", "T", { style: "emphasis" }),
      e(5, 6, "R", "L", { bends: [[784, 298], [784, 170]], style: "emphasis" }),
      e(6, 7, "B", "T", { label: "回读 vN|回讀 vN|Read vN|vN読込", labelPos: [914, 234], style: "dashed" }),
      e(7, 5, "L", "R", { label: "写入 vN+1|寫入 vN+1|Write vN+1|vN+1書込", labelPos: [784, 318], style: "dashed" }),
    ],
  },

  vibe: {
    number: "07",
    tone: "#6c477d",
    width: 1040,
    height: 400,
    focus: 4,
    headline:
      "百套参考设计拆解为版本锁定的独立前端包，Agent 轻量改写后经 Cheerio AST 静态安检拦截外部依赖，最终打包为离线单页与源码包。|百套參考設計拆解為版本鎖定的獨立前端套件，Agent 輕量改寫後經 Cheerio AST 靜態安檢攔截外部相依，最終打包為離線單頁與原始碼包。|100 version-locked design specs feed an Agent customizer gated by a Cheerio AST validator for zero-dependency HTML and source delivery.|100種の設計テンプレートを Agent が軽量編集し、Cheerio AST 検査で外部依存を遮断して単一 HTML とソース一式を出力。",
    groups: [
      g(
        14,
        14,
        224,
        356,
        "百套设计资产库|百套設計資產庫|100 Design Specs|100種の設計資産",
      ),
      g(
        274,
        14,
        492,
        356,
        "轻量定制与 Cheerio AST 安检|輕量客製與 Cheerio AST 安檢|Customize & AST Gate|軽量編集と AST 検証",
        true,
      ),
      g(
        802,
        14,
        224,
        356,
        "双端交付产物|雙端交付產物|Bundle Delivery|成果物出力",
      ),
    ],
    nodes: [
      n(28, 60, 0, "input", "100 DESIGN SPECS", "版式字阶与交互拆解|版式字階與互動拆解|100 site design specs|100サイトの設計分析"),
      n(28, 224, 0, "store", "SHA-256 REGISTRY", "版本锁与体积/软链安检|版本鎖與體積/軟連結安檢|SHA-256 & safety lock|版ロック・安全検証"),
      n(288, 60, 1, "out", "CATALOG & DEMO", "多维筛选与实时预览|多維篩選與即時預覽|Filter & live demo|検索・リアルタイム試用", 196),
      n(288, 224, 1, "model", "WEB DESIGN AGENT", "保留辨识度的轻量改写|保留辨識度的輕量改寫|Identity-safe edit|設計を維持した編集", 196),
      n(556, 138, 2, "gate", "CHEERIO VALIDATOR", "AST 零外链零 @import 校验|AST 零外連零 @import 校驗|Zero-external AST gate|外部依存ゼロ検証", 196),
      n(556, 266, 2, "process", "FFLATE BUNDLER", "单页与原模板打包|單頁與原範本打包|fflate ZIP bundler|fflate ZIP 圧縮", 196),
      n(816, 108, 3, "out", "SELF-CONTAINED HTML", "内嵌资源离线单页|內嵌資源離線單頁|Offline index.html|自己完結 index.html"),
      n(816, 246, 3, "out", "SOURCE ZIP + DOC", "完整源码与修改说明|完整原始碼與修改說明|Source kit & guide|ソース一式と手引"),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "solid" }),
      e(1, 2, "R", "L", { bends: [[254, 256], [254, 92]], style: "solid" }),
      e(1, 3, "R", "L", { label: "源码上下文|原始碼上下文|Context|コンテキスト", labelPos: [256, 256], style: "emphasis" }),
      e(2, 3, "B", "T", { label: "选定版本|選定版本|Select|選択", labelPos: [386, 174], style: "solid" }),
      e(3, 4, "R", "L", { bends: [[512, 244], [512, 156]], style: "emphasis" }),
      e(4, 3, "L", "R", { bends: [[534, 184], [534, 268]], label: "违规打回|違規退回|Reject|差戻", labelPos: [534, 224], style: "dashed" }),
      e(4, 5, "B", "T", { style: "emphasis" }),
      e(5, 6, "R", "L", { bends: [[784, 298], [784, 140]], style: "emphasis" }),
      e(5, 7, "R", "L", { bends: [[784, 298], [784, 278]], style: "solid" }),
    ],
  },

  chords: {
    number: "08",
    tone: "#346750",
    width: 1040,
    height: 510,
    focus: 6,
    headline:
      "BS-RoFormer-SW 分离六轨并叠加无声伴奏后，四轨独立 AMT 转录与本地 MLX 伴奏和弦解码并行推进，经指纹/时长校验及 Beat This!+BACHI 对照后在原曲时钟同步回放。|BS-RoFormer-SW 分離六軌並疊加無聲伴奏後，四軌獨立 AMT 轉錄與本機 MLX 伴奏和弦解碼並行推進，經指紋/時長校驗及 Beat This!+BACHI 對照後在原曲時鐘同步播放。|BS-RoFormer-SW splits six stems for parallel 4-track AMT and MLX backing-track chord decoding, cross-checked by Beat This! + BACHI.|BS-RoFormer-SW で6ステム分離後、4楽器の個別 MIDI 転写と MLX 伴奏コード解析を並列実行し、検算のうえ同期再生する。",
    groups: [
      g(
        14,
        14,
        224,
        444,
        "预处理与六轨分离|前處理與六軌分離|Audio & 6-Stem Split|前処理と6ステム分離",
      ),
      g(
        266,
        14,
        504,
        444,
        "双路并行推理 (四轨 AMT + 音频和弦)|雙路並行推論 (四軌 AMT + 音訊和弦)|Parallel AMT & Backing Chord Inference|並列推論 (4楽器 AMT + 伴奏コード)",
        true,
      ),
      g(
        798,
        14,
        228,
        444,
        "核验与同步回放|核驗與同步播放|Validation & Playback|検証と同期再生",
      ),
    ],
    nodes: [
      n(28, 76, 0, "input", "MP3 + SHA-256", "原曲指纹与 44.1k PCM|原曲指紋與 44.1k PCM|SHA-256 & 44.1k PCM|原曲ハッシュとPCM"),
      n(28, 250, 0, "model", "BS-RoFormer-SW", "六轨分离与无声伴奏|六軌分離與無聲伴奏|6-stem & backing sum|6ステム分離・伴奏合成"),
      n(280, 46, 1, "model", "Transkun", "键盘 MIDI|鍵盤 MIDI|Piano MIDI|鍵盤 MIDI", 200, 52),
      n(280, 108, 1, "model", "Tsumugi guitar_v1_5", "吉他 MIDI|吉他 MIDI|Guitar MIDI|ギター MIDI", 200, 52),
      n(280, 170, 1, "model", "Tsumugi bass_v2", "贝斯 MIDI|貝斯 MIDI|Bass MIDI|ベース MIDI", 200, 52),
      n(280, 232, 1, "model", "ADTOF", "鼓组 MIDI|鼓組 MIDI|Drum MIDI|ドラム MIDI", 200, 52),
      n(280, 382, 2, "model", "MERT-v2 + SheetSage2", "MLX 伴奏和弦解码|MLX 伴奏和弦解碼|MLX chord decoding|MLX 伴奏コード解読", 200, 62),
      n(552, 292, 2, "gate", "INTERVAL VALIDATOR", "指纹与时长核验|指紋與時長核驗|Hash & duration check|ハッシュと長さ検証", 204, 62),
      n(552, 382, 2, "model", "Beat This! + BACHI", "节拍网格与 MIDI 对照|節拍網格與 MIDI 對照|Beat grid & BACHI diff|拍グリッド対照", 204, 62),
      n(812, 144, 3, "out", "SYNC PLAYER + MIDI", "原曲同步与四轨导出|原曲同步與四軌匯出|Sync play & 4 MIDIs|同期再生・MIDI出力", 200, 64),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "emphasis" }),
      e(1, 2, "R", "L", { bends: [[250, 282], [250, 72]], style: "solid" }),
      e(1, 3, "R", "L", { bends: [[250, 282], [250, 134]], style: "solid" }),
      e(1, 4, "R", "L", { bends: [[250, 282], [250, 196]], style: "solid" }),
      e(1, 5, "R", "L", { bends: [[250, 282], [250, 258]], style: "solid" }),
      e(1, 6, "B", "L", { bends: [[126, 413]], label: "无主唱伴奏|無主唱伴奏|Backing FLAC|伴奏FLAC", labelPos: [196, 413], style: "emphasis" }),
      e(0, 8, "L", "B", { bends: [[8, 108], [8, 482], [654, 482]], label: "原曲节拍|原曲節拍|Beat ref|拍基準", labelPos: [380, 482], style: "dashed" }),
      e(2, 9, "R", "L", { bends: [[782, 72], [782, 160]], style: "solid" }),
      e(3, 9, "R", "L", { bends: [[782, 134], [782, 170]], style: "solid" }),
      e(4, 9, "R", "L", { bends: [[782, 196], [782, 180]], style: "solid" }),
      e(5, 9, "R", "L", { bends: [[782, 258], [782, 190]], style: "solid" }),
      e(6, 7, "R", "L", { bends: [[516, 413], [516, 323]], style: "emphasis" }),
      e(7, 9, "R", "B", { bends: [[912, 323]], style: "emphasis" }),
      e(8, 7, "T", "B", { label: "对照|對照|Diff|比較", labelPos: [654, 367], style: "dashed" }),
    ],
  },

  ppt: {
    number: "09",
    tone: "#8a5335",
    width: 1040,
    height: 400,
    focus: 3,
    headline:
      "受控联网检索与双层母版库先确定内容与 XML 槽位容量，生成原生可编辑对象后经逐页几何质检与局部修复闭环，再渲染预览与 PDF。|受控連網檢索與雙層母片庫先確定內容與 XML 槽位容量，產生原生可編輯物件後經逐頁幾何質檢與局部修復閉環，再算繪預覽與 PDF。|Budgeted search and OOXML slot capacities feed native slide synthesis, gated by per-page geometric QA and local repair before rendering.|検索と OOXML スロット容量からネイティブ要素を生成し、ページ毎の幾何検査と局所修復を経て PDF・プレビューを出力する。",
    groups: [
      g(
        14,
        14,
        492,
        356,
        "资料检索与双层模板解析|資料檢索與雙層範本解析|Brief & OOXML Master|検索と OOXML マスター",
      ),
      g(
        542,
        14,
        232,
        356,
        "几何质检与局部修复|幾何質檢與局部修復|Geometric QA Loop|幾何検査と局所修復",
        true,
      ),
      g(
        802,
        14,
        224,
        356,
        "原生交付与渲染|原生交付與算繪|PPTX & Rendering|PPTX と描画出力",
      ),
    ],
    nodes: [
      n(28, 60, 0, "input", "BRIEF & SEARCH", "受限检索与逐页大纲|受限檢索與逐頁大綱|Budgeted search & brief|検索予算管理と構成"),
      n(28, 224, 0, "store", "VISUAL INDEX", "风格配色视觉索引|風格配色視覺索引|Visual style index|デザイン・配色索引"),
      n(288, 224, 1, "store", "OOXML MASTER XML", "解析母版槽位与容量|解析母片欄位與容量|Master XML slot limits|XML 枠容量解析", 204),
      n(288, 60, 1, "model", "SLIDE SYNTHESIS", "原生文本/表格/图表|原生文字/表格/圖表|Native OOXML objects|ネイティブ要素生成", 204),
      n(556, 108, 2, "gate", "GEOMETRIC QA", "字号/行数/溢出/对比度|字級/行數/溢出/對比度|Bounds & contrast QA|文字・枠・コントラスト", 204),
      n(556, 250, 2, "process", "LOCAL REPAIR", "仅定位修复问题页|僅定位修復問題頁|Local slide repair|問題ページ局所修復", 204),
      n(816, 108, 3, "out", "EDITABLE PPTX", "可编辑演示文稿+讲稿|可編輯簡報+講稿|Editable PPTX & notes|編集可能 PPTX・原稿"),
      n(816, 250, 3, "process", "PNG + PDF RENDER", "基于交付文件渲染|基於交付檔案算繪|Per-slide PNG & PDF|各頁 PNG・PDF 出力"),
    ],
    edges: [
      e(0, 3, "R", "L", { style: "emphasis" }),
      e(1, 2, "R", "L", { style: "solid" }),
      e(2, 3, "T", "B", { style: "emphasis" }),
      e(3, 4, "R", "L", { bends: [[524, 92], [524, 140]], style: "emphasis" }),
      e(4, 5, "B", "T", { label: "越界|溢出|Fail|不適合", labelPos: [658, 211], style: "dashed" }),
      e(5, 4, "L", "L", { bends: [[534, 282], [534, 152]], label: "复检|複檢|Retry|再検査", labelPos: [534, 220], style: "dashed" }),
      e(4, 6, "R", "L", { label: "通过|通過|Pass|合格", labelPos: [786, 140], style: "emphasis" }),
      e(6, 7, "B", "T", { style: "solid" }),
    ],
  },

  genchi: {
    number: "10",
    tone: "#875072",
    width: 1040,
    height: 430,
    focus: 3,
    headline:
      "AllFeeds 控制器以租约调度与私有 Camoufox 采集原文，术语表约束模型拆解场次与票务窗口，经三库隔离与冲突审核后驱动日历与溯源问答。|AllFeeds 控制器以租約排程與私有 Camoufox 擷取原文，術語表約束模型拆解場次與票務窗口，經三庫隔離與衝突審核後驅動日曆與溯源問答。|Lease-scheduled workers and Camoufox capture notices; glossary-constrained LLMs extract shows and deadlines into isolated schemas.|リース制御と専用 Camoufox で告知を取得し、用語集制約 LLM が公演と締切を抽出、3 DB 分離で日誌と RAG を提供。",
    groups: [
      g(
        14,
        14,
        224,
        396,
        "AllFeeds 采集 (allfeeds)|AllFeeds 擷取 (allfeeds)|AllFeeds Ingest (allfeeds)|AllFeeds 収集 (allfeeds)",
      ),
      g(
        274,
        14,
        492,
        396,
        "术语表抽取与冲突审核 (genchi)|術語表抽取與衝突審核 (genchi)|Glossary Extract & Review (genchi)|用語制約抽出と審査 (genchi)",
        true,
      ),
      g(
        802,
        14,
        224,
        396,
        "三库隔离服务 (genchi_private)|三庫隔離服務 (genchi_private)|Product API & Views|製品 API と表示",
      ),
    ],
    nodes: [
      n(28, 60, 0, "process", "CONTROLLER LEASE", "租约调度与防惊群唤醒|租約排程與防驚群喚醒|PG lease scheduler|PG リース制御"),
      n(28, 192, 0, "process", "WORKER + CAMOUFOX", "幂等插件与私有浏览器|冪等外掛與私有瀏覽器|Idempotent & Camoufox|冪等収集・Camoufox"),
      n(28, 324, 0, "store", "RAW SNAPSHOTS", "原文与观测版本归档|原文與觀測版本封存|Versioned raw archive|原文・観測版保存"),
      n(288, 86, 1, "model", "GLOSSARY LLM", "glossary_prompt() 抽取|glossary_prompt() 抽取|Glossary-guided LLM|用語制約付き抽出", 204),
      n(288, 250, 1, "process", "TIME PRECISION", "TIME / DATE / TBD 精度|TIME / DATE / TBD 精度|Strict time precision|時刻・日付精度厳守", 204),
      n(556, 86, 2, "gate", "ENTITY & CONFLICT", "艺人名寄せ与日期核验|藝人歸戶與日期核驗|Entity & conflict check|名寄せと日付照合", 204),
      n(556, 250, 2, "store", "REVIEW QUEUE", "冲突候选人工队列|衝突候選人工佇列|Human override queue|競合候補審査キュー", 204),
      n(816, 192, 3, "store", "PRODUCT API", "三库隔离与限流代理|三庫隔離與限流代理|3-DB boundary & proxy|3DB分離・保護API"),
      n(816, 60, 3, "out", "CALENDAR + .ICS", "活动/抽选/入金日历|活動/抽選/付款日曆|no-store & 90d .ics|日程・90日 .ics"),
      n(816, 324, 3, "out", "ASK RAG + FALLBACK", "溯源问答与原文回退|溯源問答與原文回退|RAG + text fallback|出典RAG・原文フォールバック"),
    ],
    edges: [
      e(0, 1, "B", "T", { style: "solid" }),
      e(1, 2, "B", "T", { style: "solid" }),
      e(2, 3, "R", "L", { bends: [[254, 356], [254, 118]], style: "emphasis" }),
      e(3, 4, "B", "T", { style: "emphasis" }),
      e(4, 5, "R", "L", { bends: [[524, 282], [524, 118]], style: "emphasis" }),
      e(5, 6, "B", "T", { label: "冲突|衝突|Conflict|競合", labelPos: [658, 200], style: "dashed" }),
      e(6, 7, "R", "L", { bends: [[784, 282], [784, 234]], label: "放行|放行|Approve|承認", labelPos: [784, 258], style: "dashed" }),
      e(5, 7, "R", "L", { bends: [[784, 118], [784, 214]], style: "emphasis" }),
      e(7, 8, "T", "B", { style: "emphasis" }),
      e(7, 9, "B", "T", { style: "solid" }),
    ],
  },
};
