// Indexed by the stable node tags in the engineering atlas. Each note describes one operation with I/O and stack.
import type { ViewId } from "@/content/projects";

export type NodeSpec = {
  note: string;
  input: string;
  output: string;
  stack?: string;
};

export const implementation: Record<ViewId, Record<string, NodeSpec>> = {
  logicduo: {
    "WATCHLIST IMG": {
      note: "支持单次最多 8 张（每张 ≤10 MB）券商持仓或自选列表截图上传，覆盖 A 股、港股、美股与场外基金界面。|支援單次最多 8 張（每張 ≤10 MB）券商持倉或自選清單截圖上傳，涵蓋 A 股、港股、美股與場外基金介面。|Accepts up to 8 watchlist or position screenshots (≤10 MB each) across A-share, HK, US, and fund UIs.|1回最大8枚（各10MB以下）の保有・監視リスト画像を読み込み、日本以外の中国・香港・米国株や投信UIに対応。",
      input: "PNG / JPEG / WebP 截图 (≤8张)|PNG / JPEG / WebP 截圖 (≤8張)|Watchlist screenshots (≤8)|ポートフォリオ画像 (最大8枚)",
      output: "待识别图像二进制流|待辨識影像二進位串流|Base64 image payloads|画像ペイロード",
      stack: "Next.js 16 · Multipart Upload",
    },
    "SEARCH API": {
      note: "接收股票、ETF 或基金的中文简称、拼音或代码检索词，直接命中标准化联想服务，跳过视觉识别路径。|接收股票、ETF 或基金的中文簡稱、拼音或代號檢索詞，直接命中標準化聯想服務，略過視覺辨識路徑。|Takes typed stock, ETF, or fund queries straight to autocomplete and canonical matching, bypassing OCR.|銘柄名・コードの直接検索を受け付け、OCR を経由せず正規化候補へ直結。",
      input: "关键词 / 代码检索串|關鍵字 / 代號檢索字串|Ticker or fund query string|銘柄名・コード文字列",
      output: "标准候选标的列表|標準候選標的清單|Candidate instrument hits|候補銘柄リスト",
      stack: "Express 5 · /v1/search-all",
    },
    "VLM OCR · ARK": {
      note: "调用火山方舟视觉模型提取截图条目。通过精简输出 Schema（仅保留 code / name_zh / exchange / row_type 并省略 null 数值字段），将单次输出 token 从 ~480 压至 ~185，平均识别延迟从 ~4.6s 降至 ~2.8s。|呼叫火山方舟視覺模型擷取截圖條目。透過精簡輸出 Schema（僅保留 code / name_zh / exchange / row_type 並省略 null 數值欄位），將單次輸出 token 從 ~480 壓至 ~185，平均辨識延遲從 ~4.6s 降至 ~2.8s。|Calls Volcengine Ark VLM with a stripped output schema (only code, name_zh, exchange, row_type), cutting completion tokens from ~480 to ~185 and latency from ~4.6s to ~2.8s.|Volcengine Ark VLM に対し出力スキーマを4項目へ削減し、出力トークン数を約480→185、遅延を約4.6s→2.8sへ短縮。",
      input: "多张自选股截图 + 精简 Prompt|多張自選股截圖 + 精簡 Prompt|Screenshots + compact prompt|画像群 + 軽量プロンプト",
      output: "跨图去重的 RawRow[] JSON|跨圖去重的 RawRow[] JSON|Deduplicated RawRow[] JSON|重複排除済み RawRow[] JSON",
      stack: "Volcengine Ark VLM · JSON Schema",
    },
    "CANONICAL RESOLVER": {
      note: "通过代码后缀展开（如 399006.SZ ↔ 399006、SSE.601318 ↔ 601318）与交易所前缀映射，将候选归一化为全链路统一的 canonical 标识（如 cn:SSE.600519），并输出 HIGH / MEDIUM / LOW 置信度供核对。|透過代號後綴展開（如 399006.SZ ↔ 399006、SSE.601318 ↔ 601318）與交易所前綴映射，將候選正規化為全鏈路統一的 canonical 標識（如 cn:SSE.600519），並輸出 HIGH / MEDIUM / LOW 置信度供核對。|Expands ticker aliases and exchange prefixes into unified canonical IDs (e.g. cn:SSE.600519) with HIGH / MEDIUM / LOW confidence scoring.|コード接尾辞展開と取引所プレフィックス対応により統一 Canonical ID（例: cn:SSE.600519）と信頼度を算出。",
      input: "RawRow[] 或检索候选|RawRow[] 或檢索候選|RawRow[] or search hits|RawRow[] または検索候補",
      output: "Canonical ID + 置信度分级|Canonical ID + 置信度分級|Canonical ID + confidence|Canonical ID + 信頼度",
      stack: "TypeScript · Alias Expansion",
    },
    "EVENT ENGINE": {
      note: "按 canonical 标的并发拉取历史事件时间线、驱动逻辑摘要与未来关键日历节点，保留原始报道来源供核查。|依 canonical 標的並行拉取歷史事件時間線、驅動邏輯摘要與未來關鍵日曆節點，保留原始報導來源供查核。|Fetches event timelines, causal summaries, and upcoming catalysts by canonical ID, preserving original source citations.|Canonical ID 単位でイベント履歴・因果要約・予定カレンダーを並列取得し、出典を保持。",
      input: "Canonical 标的 ID|Canonical 標的 ID|Canonical asset ID|Canonical 銘柄 ID",
      output: "事件时间线与来源链接|事件時間線與來源連結|Event timeline & citations|イベント履歴と出典リンク",
      stack: "News Event Engine · /events",
    },
    "REALTIME MARKET": {
      note: "向行情上游并发查询实时报价、日 K 与分钟 K 线序列，并与事件发生日期对齐，支撑“量价异动—事件”同屏回看。|向行情上游並行查詢即時報價、日 K 與分鐘 K 線序列，並與事件發生日期對齊，支撐「量價異動—事件」同屏回看。|Queries real-time quotes plus daily and intraday K-line series aligned to event timestamps for price-to-catalyst inspection.|リアルタイム気配値および日足・分足を並列取得し、イベント発生日と時間軸を揃えて描画。",
      input: "Canonical ID + 时间窗口|Canonical ID + 時間視窗|Canonical ID + window|Canonical ID + 期間",
      output: "OHLC K 线与实时快照|OHLC K 線與即時快照|OHLC bars & live quote|OHLC データと現在値",
      stack: "Realtime Market Service",
    },
    "FUND & REGISTRY": {
      note: "联动基金接口与注册中心，补全公募基金重仓持股映射、净值走势、基准指数及同业可比标的，实现“持仓基金 → 底层个股事件”穿透。|聯動基金介面與註冊中心，補全公募基金重倉持股映射、淨值走勢、基準指數及同業可比標的，實現「持倉基金 → 底層個股事件」穿透。|Joins fund holdings, NAV series, market benchmarks, and peer registries so fund investors can trace into underlying stock events.|投信の組入上位銘柄・基準価額・比較指数を結合し、投信保有から構成銘柄イベントへの貫通分析を実現。",
      input: "基金/股票 Canonical ID|基金/股票 Canonical ID|Fund or stock canonical ID|投信/株式 Canonical ID",
      output: "重仓明细、净值与同业映射|重倉明細、淨值與同業映射|Holdings, NAV & peer map|組入明細・基準価額・同業",
      stack: "Fund API · Registry API",
    },
    "LOCAL + POSTGRES": {
      note: "未登录时以浏览器 localStorage 承载临时监控清单；登录后无缝合并同步至 PostgreSQL 云端工作区与具名清单，按套餐控制上限。|未登入時以瀏覽器 localStorage 承載臨時監控清單；登入後無縫合併同步至 PostgreSQL 雲端工作區與具名清單，依方案控制上限。|Stores guest lists in localStorage and merges them into PostgreSQL workspaces and named lists upon sign-in.|未ログイン時は localStorage に保持し、ログイン後に PostgreSQL のワークスペース・名前付きリストへ同期。",
      input: "Canonical 清单变更事件|Canonical 清單變更事件|Watchlist mutations|リスト更新イベント",
      output: "持久化工作区与分享链接|持久化工作區與分享連結|Synced workspace & URL|永続化ワークスペース",
      stack: "PostgreSQL · localStorage",
    },
    "NEXT.JS + ECHARTS": {
      note: "Master-detail 多标的界面：左侧管理自选清单，右侧以 ECharts 联动渲染 K 线、事件标记、相对大盘表现与来源详情弹窗。|Master-detail 多標的介面：左側管理自選清單，右側以 ECharts 聯動渲染 K 線、事件標記、相對大盤表現與來源詳情彈窗。|Master-detail interface rendering ECharts K-lines overlaid with event markers, relative performance charts, and source evidence.|Master-Detail 画面で ECharts チャート上にイベントマーカーや相対比較を描画し、原典モーダルへ接続。",
      input: "聚合行情、事件与清单状态|聚合行情、事件與清單狀態|Aggregated market & event JSON|集約データ一式",
      output: "交互式多标的投研工作台|互動式多標的投研工作台|Interactive research workbench|対話型リサーチ画面",
      stack: "Next.js 16 · React 19 · ECharts",
    },
  },

  luojilongxia: {
    "MULTI-SOURCE": {
      note: "持续从 PostgreSQL 资讯库与 Bocha 等外部源拉取财经报道正文，按观测版本保留原文出处，作为事件抽取管线的唯一输入。|持續從 PostgreSQL 資訊庫與 Bocha 等外部源拉取財經報導內文，按觀測版本保留原文出處，作為事件抽取管線的唯一輸入。|Ingests financial news from PostgreSQL and Bocha streams while preserving raw source attribution for downstream provenance.|PostgreSQL と外部検索から金融ニュース本文を継続取得し、出典情報を保持したまま処理管線へ投入。",
      input: "多源财经报道与时间戳|多源財經報導與時間戳記|Raw articles & timestamps|ニュース本文・タイムスタンプ",
      output: "去重后的待筛文章批次|去重後的待篩文章批次|Deduplicated article batch|重複排除済み記事バッチ",
      stack: "Python · PG / Bocha Ingest",
    },
    "3-WAY SCREEN": {
      note: "基于规则引擎将原始文章三分流：短文快讯进入事件提取流，深度长文进入因果逻辑抽取流，纯噪声或重复通稿直接过滤，降低大模型推理成本。|基於規則引擎將原始文章三分流：短文快訊進入事件提取流，深度長文進入因果邏輯抽取流，純雜訊或重複通稿直接過濾，降低大模型推論成本。|Rule-based 3-way router splits short news into event extraction, long analysis into causal logic extraction, and drops noise.|ルール選別により短報をイベント抽出、長文分析を因果抽出へ分岐し、ノイズ記事を早期除外して推論負荷を削減。",
      input: "原始文章正文与元数据|原始文章內文與中繼資料|Raw article text & metadata|記事本文・メタデータ",
      output: "事件流 / 分析流 / 丢弃|事件流 / 分析流 / 丟棄|Event / Analysis / Drop|イベント / 分析 / 除外",
      stack: "Rule Screen · 3-Way Router",
    },
    "EVENT LLM": {
      note: "对短文流执行 LLM 精筛分类与结构化简讯提取，单篇综合报道可拆解出多条独立事件 brief，并附带市场与情绪维度标签。|對短文流執行 LLM 精篩分類與結構化簡訊提取，單篇綜合報導可拆解出多條獨立事件 brief，並附帶市場與情緒維度標籤。|LLM refines classification and extracts atomic event briefs, allowing one roundup article to yield multiple distinct events.|LLM で記事を精査し独立したイベント要約を抽出。まとめ記事からも複数イベントを構造化して分離。",
      input: "短文事件流正文|短文事件流內文|Short-news stream|短文イベントストリーム",
      output: "结构化事件简讯 (Briefs)|結構化事件簡訊 (Briefs)|Structured event briefs|構造化イベント要約",
      stack: "LLM Batch Classifier · Extractor",
    },
    "LOGIC EXTRACT": {
      note: "针对长篇研报与深度分析流，先做规则去噪，再通过因果逻辑抽取写入 logic_pool，沉淀事件对产业链与标的的传导机制。|針對長篇研報與深度分析流，先做規則去噪，再透過因果邏輯抽取寫入 logic_pool，沉澱事件對產業鏈與標的的傳導機制。|Filters noise in long-form analysis and extracts causal transmission chains into logic_pool for downstream enrichment.|長文分析記事のノイズを除去したうえで因果伝達ロジックを抽出し、logic_pool へ蓄積。",
      input: "长文分析流正文|長文分析流內文|Long-form analysis stream|長文分析ストリーム",
      output: "因果逻辑三元组 (logic_pool)|因果邏輯三元組 (logic_pool)|Causal chains (logic_pool)|因果ロジック (logic_pool)",
      stack: "Analysis Screen · Logic Extractor",
    },
    "MICRO-CLUSTER": {
      note: "为每条简讯构建 Descriptor 特征表示并执行分桶微聚类（brief_cluster + micro_cluster），将同一时段相似报道快速合并以收敛候选规模。|為每條簡訊建置 Descriptor 特徵表示並執行分桶微聚類（brief_cluster + micro_cluster），將同一時段相似報導快速合併以收斂候選規模。|Builds descriptors and runs bucketed micro-clustering to collapse simultaneous reports of the same story before pool matching.|各要約に Descriptor を生成してバケット単位で微クラスタリングし、同時期の同一報道を圧縮。",
      input: "原子事件简讯列表|原子事件簡訊清單|Atomic event briefs|イベント要約群",
      output: "微聚类事件簇|微聚類事件簇|Micro-clustered groups|微クラスタグループ",
      stack: "Descriptor · Bucket Clustering",
    },
    "ACTIVE RECALL & JUDGE": {
      note: "从活跃事件池（event_pool_nodes）召回相似历史节点，由模型裁决三态动作：merge（合并续报）、new_event（新建事件）或 same_story_new_phase（同一故事新阶段）。|從活躍事件池（event_pool_nodes）召回相似歷史節點，由模型裁決三態動作：merge（合併續報）、new_event（新建事件）或 same_story_new_phase（同一故事新階段）。|Recalls candidate nodes from the active event pool and adjudicates merge, new_event, or same_story_new_phase.|アクティブプールから類似イベントを想起し、統合・新規・同一事案の新フェーズを3値で裁定。",
      input: "微聚类簇 + 活跃事件池|微聚類簇 + 活躍事件池|Clusters + active event pool|クラスタ + イベントプール",
      output: "三态裁决与更新后事件节点|三態裁決與更新後事件節點|Adjudicated event pool nodes|裁定済みイベントノード",
      stack: "Active Recall · 3-State LLM Judge",
    },
    "ENRICH DAEMON": {
      note: "常驻异步守护进程消费 task_queue，结合因果逻辑池补全事件与股票/行业的关联权重，构建 event-instrument 异构图并生成叙事摘要。|常駐非同步守護程序消費 task_queue，結合因果邏輯池補全事件與股票/行業的關聯權重，建置 event-instrument 異構圖並生成敘事摘要。|Async daemon consumes task_queue to link events and instruments into a heterogeneous graph with LLM-generated narratives.|非同期デーモンがキューを消費し、イベントと銘柄の異種グラフおよび解説文を構築・永続化。",
      input: "task_queue + logic_pool|task_queue + logic_pool|task_queue + logic_pool|task_queue + logic_pool",
      output: "event_instrument_links_v2|event_instrument_links_v2|Heterogeneous graph links|異種グラフ関連付け",
      stack: "Async Enrich Daemon · PostgreSQL",
    },
    "OHLC DAILY BARS": {
      note: "独立行情管线按市场、canonical 标的与交易日归档开/高/低/收与成交量，单次接口支持最多 400 个自然日（400 根 K 线）的高效读取。|獨立行情管線依市場、canonical 標的與交易日封存開/高/低/收與成交量，單次介面支援最多 400 個自然日（400 根 K 線）的高效讀取。|Independent market-data store indexing daily OHLC bars by market, canonical asset, and trading date (up to 400 bars/query).|ニュースとは独立した日足ストア。市場・銘柄・日付で索引化し、1リクエスト最大400本を高速返却。",
      input: "独立日线行情源|獨立日線行情源|Upstream OHLC market feed|上流 OHLC データ",
      output: "按标的和日期索引的日线表|依標的和日期索引的日線表|Indexed daily OHLC series|索引済み日足テーブル",
      stack: "Market Data · PostgreSQL",
    },
    "REDIS GATEWAY": {
      note: "基于 Redis 实现多维度防护：每 Key 共享日预算（9,500 次/日）、账号级原子并发信号量（租约过期回收）、接口独立 RPM 限流，并在 60s 内检测多出口 IP 时动态注入 provider_notice。|基於 Redis 實現多維度防護：每 Key 共享日預算（9,500 次/日）、帳號級原子並行信號量（租約過期回收）、介面獨立 RPM 限流，並在 60s 內檢測多出口 IP 時動態注入 provider_notice。|Redis gateway enforces per-key daily budgets, atomic concurrency leases, per-route RPM limits, and 60s multi-egress detection.|Redis によりキー別日次予算・アトミック同時実行リース・RPM 制限および60秒多重出口検知を実施。",
      input: "API Key + 请求路径 + 客户端 IP|API Key + 請求路徑 + 客戶端 IP|API Key + route + IP|API Key + パス + IP",
      output: "鉴权放行与带 Key 隔离缓存|驗證放行與帶 Key 隔離快取|Authorized & key-isolated cache|認可とキー分離キャッシュ",
      stack: "Node.js · Redis Lua / Semaphores",
    },
    "V1 JSON API": {
      note: "向量化研究与 Agent 开发者交付结构化只读 REST 接口（recent-events / instrument-events / instrument-daily-bars / search），附带用量告警与最近 50 条调用审计。|向量化研究與 Agent 開發者交付結構化唯讀 REST 介面（recent-events / instrument-events / instrument-daily-bars / search），附帶用量告警與最近 50 條呼叫稽核。|Serves structured JSON endpoints for events, daily bars, and search, backed by usage anomaly alerts and audit logs.|イベント・日足・検索の V1 JSON API を提供し、利用異常アラートと直近50件の監査ログを装備。",
      input: "通过风控的 V1 查询请求|通過風控的 V1 查詢請求|Validated V1 REST request|検証済み V1 リクエスト",
      output: "结构化事件 / 日线 JSON|結構化事件 / 日線 JSON|Structured events / OHLC JSON|構造化イベント / 日足 JSON",
      stack: "Express · Prisma · REST v1",
    },
  },

  forearena: {
    "SUBSCRIPTION": {
      note: "记录用户或系统订阅的目标资产（Bitcoin / Gold / Brent 等）、研究频率与选定 Agent 阵容，支持 Stripe / PayPal 周期订阅同步。|記錄用戶或系統訂閱的目標資產（Bitcoin / Gold / Brent 等）、研究頻率與選定 Agent 陣容，支援 Stripe / PayPal 週期訂閱同步。|Stores subscribed assets, cadence, and agent rosters, synced with Stripe/PayPal subscription lifecycles.|対象資産・調査頻度・エージェント構成を購読設定として保持し、課金ライフサイクルと同期。",
      input: "标的、频率与 Agent 配置|標的、頻率與 Agent 配置|Asset, cadence & roster|銘柄・頻度・エージェント設定",
      output: "周期研究订阅记录|週期研究訂閱紀錄|Active subscription spec|有効な購読仕様",
      stack: "FastAPI · Stripe / PayPal",
    },
    "MARKET CALENDAR": {
      note: "维护不同资产的交易日历（如 24x7 加密资产 vs 美东盘前窗口）与多空判定中性阈值（如 30 bps），精确控制每期研究触发与收盘结算时刻。|維護不同資產的交易日曆（如 24x7 加密資產 vs 美東盤前視窗）與多空判定中性閾值（如 30 bps），精確控制每期研究觸發與收盤結算時刻。|Tracks asset-specific calendars (24x7 vs ET pre-market) and neutral bps thresholds to trigger runs and settle outcomes.|資産別の取引暦（24x7 や米国時間窓）と中立閾値（bps）を管理し、起動と結果確定時刻を制御。",
      input: "市场日历规则与 ET 时区|市場日曆規則與 ET 時區|Calendar code & ET clock|取引暦コード・ET 時刻",
      output: "当期触发窗口与 as_of 截止点|當期觸發視窗與 as_of 截止點|Due window & as_of cutoff|実行ウィンドウと as_of 締切",
      stack: "ZoneInfo · Market Calendar",
    },
    "SCHEDULER + LEASE": {
      note: "独立调度进程按日历创建 V2ResearchRun 与各 Agent 任务，维护尝试级租约（attempt lease）与指数退避重试，超时或额度耗尽时优先切换至其他健康 Runtime 账号。|獨立排程程序按日曆建立 V2ResearchRun 與各 Agent 任務，維護嘗試級租約（attempt lease）與指數退避重試，逾時或額度耗盡時優先切換至其他健康 Runtime 帳號。|Creates scheduled runs, manages attempt leases and exponential backoff retries, and fails over to healthy runtime slots.|定期ジョブを生成し、試行リースとバックオフ再試行を管理。障害時は別ランタイムへ自動切替。",
      input: "到期的订阅与市场窗口|到期的訂閱與市場視窗|Due subscription & window|期限到来した購読設定",
      output: "带租约与截止时间的 Agent 任务|帶租約與截止時間的 Agent 任務|Leased Agent tasks|リース付きタスク",
      stack: "forearena-scheduler · PostgreSQL",
    },
    "AS_OF GUARD": {
      note: "严苛的信息防穿越守卫：强制校验所有外部检索来源的发布时间，拒绝任何 published_at 晚于当期 question as_of 的证据，确保盘前预测回测的严谨性。|嚴苛的資訊防穿越守衛：強制校驗所有外部檢索來源的發布時間，拒絕任何 published_at 晚於當期 question as_of 的證據，確保盤前預測回測的嚴謹性。|Strict anti-lookahead guard rejecting any citation whose published_at exceeds the edition’s as_of timestamp.|未来情報の混入を防ぐため、全出典の公開日時が設問の as_of 以前であることを厳格に検証。",
      input: "Agent 结论与带时间戳引用|Agent 結論與帶時間戳記引用|Stance + timestamped citations|見解と日時付き出典",
      output: "通过时间校验的合规证据|通過時間校驗的合規證據|Time-verified evidence|時系列検証済み根拠",
      stack: "Temporal Integrity Validator",
    },
    "V3 LONG-POLL": {
      note: "部署于独立 Agent 主机的 Pull Runtime V3：不暴露公网端口，通过出站长轮询拉取兼容任务、续期租约、流式回传进度，并用主机级互斥锁避免同账号并发冲突。|部署於獨立 Agent 主機的 Pull Runtime V3：不暴露公網連接埠，透過出站長輪詢拉取相容任務、續期租約、串流回傳進度，並用主機級互斥鎖避免同帳號並行衝突。|Outbound long-poll worker with zero public ports: heartbeats capabilities, renews leases, streams progress, and enforces per-account host locks.|公開ポートを持たない Pull 型ワーカー。長輪詢でタスクを受領し、リース延長と進捗配信、アカウント排他制御を実行。",
      input: "Backend Runtime V3 长轮询|Backend Runtime V3 長輪詢|Runtime V3 long-poll|Runtime V3 ロングポーリング",
      output: "并行调度本地与 API 适配器|並行排程本機與 API 轉接器|Dispatched adapter calls|アダプター並列実行",
      stack: "Pull Runtime V3 · Host Locks",
    },
    "CLI AGENTS": {
      note: "统一封装 Codex CLI、Claude Code、Kimi Code（含 Formula 工具）及 DeepSeek Harness 等本地研究型 Agent 适配器，在受控执行窗口内完成深度多步检索。|統一封裝 Codex CLI、Claude Code、Kimi Code（含 Formula 工具）及 DeepSeek Harness 等本機研究型 Agent 轉接器，在受控執行視窗內完成深度多步檢索。|Adapters for Codex CLI, Claude Code, Kimi Code, and DeepSeek Harness running multi-step research within bounded timeouts.|Codex CLI、Claude Code、Kimi Code、DeepSeek Harness を統一アダプター化し、制限時間内で多段階調査を実行。",
      input: "研究任务与剩余执行窗口|研究任務與剩餘執行視窗|Research task & deadline|調査タスク・制限時間",
      output: "LONG / NEUTRAL / SHORT + 依据|LONG / NEUTRAL / SHORT + 依據|Stance + reasoning & sources|ポジション判断と根拠",
      stack: "Codex · Claude · Kimi · DeepSeek",
    },
    "SEARCH AGENTS": {
      note: "并行接入 Gemini Research、Grok Responses、Perplexity Finance、豆包 Ark、千问、智谱与百度 AI 搜索，形成异构多模型观点对照。|並行接入 Gemini Research、Grok Responses、Perplexity Finance、豆包 Ark、千問、智譜與百度 AI 搜尋，形成異構多模型觀點對照。|Parallel search-grounded adapters across Gemini, Grok, Perplexity Finance, Doubao, Qwen, Zhipu, and Baidu AI Search.|Gemini、Grok、Perplexity Finance、Doubao、Qwen 等複数の検索特化モデルを並列呼び出しし、見解の多様性を確保。",
      input: "标准化标的简报 Prompt|標準化標的簡報 Prompt|Normalized asset prompt|正規化済み調査プロンプト",
      output: "带出处的独立仓位判断|帶出處的獨立倉位判斷|Grounded stance & citations|出典付きポジション見解",
      stack: "Gemini · Grok · Perplexity · Ark",
    },
    "EDITION ARCHIVE": {
      note: "将每期主线叙事、近 24 小时变化、未来一周情景推演及各 Agent 仓位与引用固化为不可变期数快照，保留完整历史版本。|將每期主線敘事、近 24 小時變化、未來一週情境推演及各 Agent 倉位與引用固化為不可變期數快照，保留完整歷史版本。|Archives each edition’s thesis, 24h deltas, weekly scenarios, and per-agent citations as immutable snapshots.|各号の主要論点・24時間変化・1週間シナリオ・各担当の根拠を不変スナップショットとして保存。",
      input: "通过防穿越校验的多方观点|通過防穿越校驗的多方觀點|Verified multi-agent views|検証済み複数エージェント見解",
      output: "按期号 t 归档的投研简报|按期號 t 封存的投研簡報|Immutable Edition / t|号別不変レポート",
      stack: "PostgreSQL · Versioned Snapshot",
    },
    "PULSE & EQUITY": {
      note: "基于已收盘真实行情结算每期多空判断，逐期对比新证据如何改变立场，并按真实预测记录构建各 Agent 模拟净值与胜率曲线。|基於已收盤真實行情結算每期多空判斷，逐期對比新證據如何改變立場，並按真實預測紀錄建置各 Agent 模擬淨值與勝率曲線。|Settles directional calls against realized market closes, diffs editions over time, and computes per-agent equity curves.|実市場の終値で各期の方向性予測を確定し、前号との差分比較およびエージェント別収益曲線を算出。",
      input: "历史简报序列 + 真实收盘价|歷史簡報序列 + 真實收盤價|Edition series + realized closes|過去号列 + 確定終値",
      output: "跨期变化对比与净值排行榜|跨期變化對比與淨值排行榜|Edition diff & equity leaderboard|期別差分・収益ランキング",
      stack: "Market Equity · Leaderboard",
    },
  },

  councia: {
    "USER / REF FEED": {
      note: "支持用户自然语言自由提问，同时持续同步 Polymarket、Kalshi 等外部预测市场的高热度活跃议题作为参考候选（与用户提问实体隔离）。|支援用戶自然語言自由提問，同時持續同步 Polymarket、Kalshi 等外部預測市場的高熱度活躍議題作為參考候選（與用戶提問實體隔離）。|Accepts free-form user prompts alongside synced Polymarket and Kalshi reference candidates kept in separate entities.|ユーザーの自然言語質問と、Polymarket・Kalshi から同期した外部市場の注目設問を分離して受け付け。",
      input: "用户提问或外部市场议题|用戶提問或外部市場議題|User prompt or external feed|質問入力または外部市場データ",
      output: "待规范化的原始研究问题|待規範化的原始研究問題|Raw question candidate|未正規化の設問候補",
      stack: "Next.js · Polymarket / Kalshi",
    },
    "QUESTION STUDIO": {
      note: "将输入规范化为英文 Canonical 问题并生成独立中文翻译，构建 2–6 个互斥选项；对预测题强制校验 365 天期限、判定规则与权威来源，并执行提示注入与敏感内容安检。|將輸入規範化為英文 Canonical 問題並生成獨立中文翻譯，建構 2–6 個互斥選項；對預測題強制校驗 365 天期限、判定規則與權威來源，並執行提示注入與敏感內容安檢。|Normalizes prompts into canonical English + Chinese translation with 2–6 mutually exclusive options, resolution rules, and prompt-injection checks.|英語正本と中国語訳、2〜6個の排他的選択肢を生成し、予測設問の判定基準・期限検査およびプロンプト注入対策を実施。",
      input: "原始自然语言与外部上下文|原始自然語言與外部上下文|Raw prompt & context|原文とコンテキスト",
      output: "不可变问题规范 (QuestionSpec)|不可變問題規範 (QuestionSpec)|Validated QuestionSpec|検証済み設問仕様",
      stack: "Question Studio · Injection Guard",
    },
    "RUNTIME ENROLL": {
      note: "管理员签发 15 分钟一次性注册令牌（fae_v3_...），Agent 主机换取 0600 权限本地凭证并上报能力心跳；所有模型密钥永不进入 Backend 主机。|管理員簽發 15 分鐘一次性註冊權杖（fae_v3_...），Agent 主機換取 0600 權限本機憑證並回報能力心跳；所有模型金鑰永不進入 Backend 主機。|Admin issues a 15-min one-time enrollment token exchanged for 0600 runtime credentials; provider secrets never leave the Agent host.|15分有効の一時トークンで専用ホストを登録し、0600権限で認証情報を分離管理。モデル鍵はバックエンドへ渡さない。",
      input: "一次性注册令牌 + 能力清单|一次性註冊權杖 + 能力清單|One-time token + capabilities|一時トークン + 能力一覧",
      output: "已隔离的 Runtime V3 执行槽|已隔離的 Runtime V3 執行槽|Enrolled Runtime V3 slots|分離済み実行スロット",
      stack: "Runtime V3 · Credential Isolation",
    },
    "AGENT COUNCIL A": {
      note: "入选的 3/6/10 家注册 Agent 各自独立检索与推理：必须从规范选项中择一立场（禁止中立逃避），对预测题额外输出总和为 1 的概率分布。|入選的 3/6/10 家註冊 Agent 各自獨立檢索與推理：必須從規範選項中擇一立場（禁止中立逃避），對預測題額外輸出總和為 1 的機率分布。|Each enrolled agent independently researches and commits to one canonical option (no neutral dodge), plus calibrated probabilities (∑p=1) for predictions.|選ばれたエージェントが独立調査し、正規選択肢から1つを必ず選択。予測設問では合計1の確率分布を提出。",
      input: "QuestionSpec + 选项与规则|QuestionSpec + 選項與規則|QuestionSpec & rules|設問仕様と判定ルール",
      output: "选项、概率分布与核心论证|選項、機率分布與核心論證|Choice, probs & argument|選択・確率・論拠",
      stack: "17 Registered Agents · Runtime V3",
    },
    "AGENT COUNCIL B…N": {
      note: "其余异构模型并行独立作答，保留反方论据、条件限制与引用来源；Runtime 校验立场合法性后流式回传，失败尝试自动切槽重试且不计费。|其餘異構模型並行獨立作答，保留反方論據、條件限制與引用來源；Runtime 校驗立場合法性後串流回傳，失敗嘗試自動切槽重試且不計費。|Heterogeneous peer agents submit counter-arguments and citations in parallel; failed attempts retry on alternate slots without billing.|他の異種モデルも並列で反論や出典を提出。失敗時は課金せず別スロットへ自動再試行。",
      input: "同一 QuestionSpec 并行分派|同一 QuestionSpec 並行分派|Parallel dispatch|並列タスク配信",
      output: "带归属的反方论据与引用|帶歸屬的反方論據與引用|Attributed counter-arguments|帰属付き反証・出典",
      stack: "Heterogeneous Agent Roster",
    },
    "REPORT / vN": {
      note: "将本轮所有 Agent 立场、概率、依据与分歧冻结为不可变 Report Version；世界状态变化后重跑同一问题会生成新版本 vN+1，旧版报告永久可读。|將本輪所有 Agent 立場、機率、依據與歧見凍結為不可變 Report Version；世界狀態變化後重跑同一問題會生成新版本 vN+1，舊版報告永久可讀。|Freezes stances, probabilities, and citations into an immutable Report Version; re-running creates vN+1 while preserving history.|全エージェントの見解と根拠を不変レポート版として固定。再調査時は新版 vN+1 を発行し過去版も保持。",
      input: "全部已校验 Agent 回答|全部已校驗 Agent 回答|Validated agent stances|検証済み全回答",
      output: "不可变多版本研究报告|不可變多版本研究報告|Immutable REPORT / vN|不変レポート版",
      stack: "FastAPI · Alembic · PostgreSQL",
    },
    "OPEN REPORT": {
      note: "无法在 365 天内客观裁定的开放问题仅呈现各方共识、核心分歧与证据对照，不计算准确率或 Brier Score，也不进入排行榜。|無法在 365 天內客觀裁定的開放問題僅呈現各方共識、核心歧見與證據對照，不計算準確率或 Brier Score，也不進入排行榜。|Open questions publish consensus, disagreement, and evidence comparisons without accuracy scoring or leaderboard ranking.|365日以内に客観判定できない自由設問は合意と対立点の比較のみを公開し、採点やランキング対象外とする。",
      input: "开放题 Report Version|開放題 Report Version|Open-question report|自由設問レポート",
      output: "多立场观点对比视图|多立場觀點對比檢視|Consensus & dissent view|合意・相違点ビュー",
      stack: "Next.js · Access Control",
    },
    "BRIER SCORE ENGINE": {
      note: "预测题到期并取得权威客观裁定后，按“题内多版本先平均、题间等权汇总”计算 Brier Score 并映射为 0–100 预测指数，达标（≥5题且覆盖率≥80%）后入榜。|預測題到期並取得權威客觀裁定後，按「題內多版本先平均、題間等權彙總」計算 Brier Score 並映射為 0–100 預測指數，達標（≥5題且覆蓋率≥80%）後入榜。|Once resolved against authoritative sources, averages versions per question, weights questions equally, and maps Brier Score to a 0–100 index.|期限後の公式結果に基づき、設問内平均・設問間等重みで Brier Score を算出し 0–100 の予測指数へ変換。",
      input: "预测题报告 + 权威裁定结果|預測題報告 + 權威裁定結果|Prediction reports + resolution|予測レポート + 確定結果",
      output: "Brier Score 与正式排行榜|Brier Score 與正式排行榜|Brier Score & leaderboard|Brier 採点と公式順位",
      stack: "Brier Scoring · Resolution Engine",
    },
    "USD CENTS LEDGER": {
      note: "全站采用整数美分站内账本：任务成功交付后按实测用量计费（失败/取消零扣费），付费解锁报告（$0.69/$0.99/$1.29）向资助者计提 65% 收益，接入 Stripe/Alipay 幂等回调。|全站採用整數美分站內帳本：任務成功交付後按實測用量計費（失敗/取消零扣費），付費解鎖報告（$0.69/$0.99/$1.29）向資助者計提 65% 收益，接入 Stripe/Alipay 冪等回調。|Integer USD-cents ledger billing only measured completed runs, crediting 65% of paid unlocks to sponsors via idempotent Stripe/Alipay webhooks.|整数セント単位の台帳で完了実行のみ課金し、有料閲覧売上の65%を出資者へ配分、Stripe/Alipay の冪等 Webhook を処理。",
      input: "成功计费事件与支付 Webhook|成功計費事件與支付 Webhook|Measured usage & webhooks|実測利用量・決済通知",
      output: "不可变账本流水与创作者分成|不可變帳本流水與創作者分成|Ledger entries & 65% split|台帳記録と65%収益配分",
      stack: "USD Cents Ledger · Stripe / Alipay",
    },
  },

  video: {
    "42 TEMPLATES": {
      note: "内置 42 套动画模板（Three.js 一镜到底、Kinetic Type 动态文字、SVG 信息图等），每次任务将选中模板源码与素材隔离拷贝至独立工作目录。|內建 42 套動畫範本（Three.js 一鏡到底、Kinetic Type 動態文字、SVG 資訊圖等），每次任務將選中範本原始碼與素材隔離拷貝至獨立工作目錄。|42 motion templates (Three.js, kinetic typography, SVG diagrams) copied into an isolated per-task workspace.|Three.js ワンテイクや動的タイポなど42種のテンプレートから、タスク毎の分離ディレクトリへコードと素材を複製。",
      input: "选定样片 ID 与用户主题素材|選定樣片 ID 與用戶主題素材|Selected template & user brief|選択テンプレートと主題素材",
      output: "隔离的独立视频工程目录|隔離的獨立影片工程目錄|Isolated project directory|分離プロジェクト一式",
      stack: "42 Motion Templates · Isolation",
    },
    "SCENE CODE AGENT": {
      note: "Agent 读取模板源码与真实资料，改写 templates/<id>.js 场景逻辑与镜头调度，并在 video_plan 中固化标题、1–12 条分镜与 12–60 秒旁白。|Agent 讀取範本原始碼與真實資料，改寫 templates/<id>.js 場景邏輯與鏡頭調度，並在 video_plan 中固化標題、1–12 條分鏡與 12–60 秒旁白。|Agent reads template code and user material to rewrite templates/<id>.js shot logic and persist a validated video_plan.|テンプレートソースと実資料を読み取り、シーンコードと1〜12カットの構成計画（video_plan）を生成。",
      input: "模板源码 + 主题脚本与资料|範本原始碼 + 主題腳本與資料|Template source + subject brief|テンプレートコード + 台本資料",
      output: "改写后的场景代码与 video_plan|改寫後的場景程式碼與 video_plan|Rewritten scene JS & video_plan|改変シーンJSと制作計画",
      stack: "Agent Tooling · video_write",
    },
    "DETERMINISTIC API": {
      note: "强制所有模板遵循 create({canvas, root, THREE, capture}) / render(t, data) 确定性时间协议，严禁外网请求、Node API 或非确定性随机，确保多帧渲染一致。|強制所有範本遵循 create({canvas, root, THREE, capture}) / render(t, data) 確定性時間協議，嚴禁外網請求、Node API 或非確定性隨機，確保多影格算繪一致。|Enforces the deterministic render(t, data) frame contract with sandboxed relative assets and zero network or Node API access.|render(t, data) の確定性フレーム規約を強制し、外部通信や Node API を遮断してフレーム再現性を保証。",
      input: "场景脚本 templates/<id>.js|場景腳本 templates/<id>.js|templates/<id>.js scene module|シーンモジュール",
      output: "沙箱化确定性帧渲染函数|沙盒化確定性影格算繪函式|Sandboxed frame renderer|サンドボックス描画関数",
      stack: "Deterministic Render Protocol",
    },
    "BIGTTS + CACHE": {
      note: "需要旁白时调用真实 TTS 合成音频并按内容哈希缓存（改画面不重复计费），读取实际音频时长精确驱动镜头与字幕时间轴，也支持静音模式。|需要旁白時呼叫真實 TTS 合成音訊並按內容雜湊快取（改畫面不重複計費），讀取實際音訊時長精確驅動鏡頭與字幕時間軸，也支援靜音模式。|Synthesizes voiceover via TTS with content-hash caching, feeding actual audio duration back into shot timing.|TTS で実音声を合成し内容ハッシュでキャッシュ。実測音声尺を基準にカット割り付けと字幕同期を行う。",
      input: "旁白稿件与选定音色 ID|旁白稿件與選定音色 ID|Narration script & voiceId|ナレーション原稿・声種ID",
      output: "narration.wav + 实测精确时长|narration.wav + 實測精確時長|narration.wav & exact duration|音声WAVと正確な尺",
      stack: "BigTTS · SHA-256 Audio Cache",
    },
    "CHROMIUM CAPTURE": {
      note: "通过无头 Chromium 挂载 viewer.html，按固定 1280×720 分辨率与确定性时间步长逐帧截屏，输出 preview-frames 或 final-frames 图像序列。|透過無頭 Chromium 掛載 viewer.html，按固定 1280×720 解析度與確定性時間步長逐格截圖，輸出 preview-frames 或 final-frames 影像序列。|Mounts viewer.html in headless Chromium at 1280×720, stepping deterministic t to capture preview or final PNG frames.|ヘッドレス Chromium で viewer.html を1280×720で起動し、確定時刻ステップごとに PNG フレームを連続キャプチャ。",
      input: "active-data.json + 确定性时间轴|active-data.json + 確定性時間軸|active-data.json + timeline|設定JSON + タイムライン",
      output: "逐帧 PNG 序列与封面海报|逐格 PNG 序列與封面海報|Frame PNG sequence & poster|連番PNGフレームとポスター",
      stack: "Headless Chromium · Three.js / SVG",
    },
    "KEYFRAME PROOF": {
      note: "Agent 必须用 file_read 检查所有预览关键帧的文字可读性与音画同步，记录 video_review 并经用户 video_confirm 后才允许正式渲染；任何修改都会使旧确认失效。|Agent 必須用 file_read 檢查所有預覽關鍵影格的文字可讀性與音畫同步，記錄 video_review 並經用戶 video_confirm 後才允許正式算繪；任何修改都會使舊確認失效。|Agent inspects every preview keyframe for legibility and timing, requiring explicit user confirmation; edits invalidate prior sign-offs.|エージェントが全プレビュー重要フレームの視認性を検証し、ユーザー承認後に本描画へ進む（修正時は承認無効化）。",
      input: "preview-frames/*.png 关键帧|preview-frames/*.png 關鍵影格|Preview keyframes|プレビュー重要フレーム",
      output: "审片放行确认或打回改稿|審片放行確認或退回改稿|Approval or revision trigger|承認または修正差し戻し",
      stack: "Multimodal Visual QA · Confirm",
    },
    "FFMPEG VERIFY": {
      note: "将正式帧序列与配音封装为 MP4 后，强制执行 ffmpeg -v error -i final.mp4 -f null - 全流解码检查及技术指标核验（verification.json），不通过则阻断交付。|將正式影格序列與配音封裝為 MP4 後，強制執行 ffmpeg -v error -i final.mp4 -f null - 全流解碼檢查及技術指標核驗（verification.json），不通過則阻斷交付。|Muxes frames and audio into MP4, then runs a full ffmpeg null-decode pass and verification.json check before delivery.|動画結合後に ffmpeg による全フレームデコード検査と技術検証（verification.json）を実施し破損を防止。",
      input: "final-frames + narration.wav|final-frames + narration.wav|Final frames + audio|最終フレーム + 音声",
      output: "通过解码验证的 final.mp4|通過解碼驗證的 final.mp4|Verified final.mp4|検証済み final.mp4",
      stack: "FFmpeg · Full-Stream Decode QA",
    },
    "MP4 + SRT + SRC": {
      note: "交付成片 MP4、封面 poster.png、对齐字幕 captions.srt、SHA-256 校验和及完整可编辑工程包（editableArchive），支持随时回到原镜头二次修改。|交付成片 MP4、封面 poster.png、對齊字幕 captions.srt、SHA-256 校驗和及完整可編輯工程包（editableArchive），支援隨時回到原鏡頭二次修改。|Delivers final MP4, poster, synced SRT captions, SHA-256 hash, and editable source archive for future shot revisions.|完成 MP4・ポスター・同期 SRT 字幕・SHA-256・編集可能プロジェクト一式を納品。",
      input: "已验证 MP4 + 工程源码|已驗證 MP4 + 工程原始碼|Verified MP4 + project files|検証済み MP4 + 工程ソース",
      output: "MP4 / SRT / 封面 / 可编辑工程|MP4 / SRT / 封面 / 可編輯工程|MP4, SRT, poster & source|MP4・SRT・表紙・編集ソース",
      stack: "editableArchive · SHA-256",
    },
  },

  cover: {
    "VISUAL CATALOG": {
      note: "收录 16 张精选封面参考与 7 张实战案例，每张参考图均配有构图结构、主色调、文字占位区域与适用受众的结构化描述，并保留原始出处记录。|收錄 16 張精選封面參考與 7 張實戰案例，每張參考圖均配有構圖結構、主色調、文字佔位區域與適用受眾的結構化描述，並保留原始出處紀錄。|Curated bank of 16 cover references and 7 examples, each annotated with layout, palette, text zones, and provenance.|厳選16種の表紙見本と7事例を収録。構図・配色・文字配置領域・想定読者を構造化して記録。",
      input: "参考封面原图与视觉标注|參考封面原圖與視覺標註|Reference images & annotations|参考画像と構造化メタデータ",
      output: "结构化视觉参考库|結構化視覺參考庫|Annotated reference catalog|構造化ビジュアルカタログ",
      stack: "image-workbench · references.mjs",
    },
    "TF-IDF + LSA 48D": {
      note: "结合参考图的视觉描述文本与像素统计特征，通过 TF-IDF 编码并以 LSA 降维至 48 维向量空间，实现从一句话需求快速检索构图与氛围相近的参考图。|結合參考圖的視覺描述文本與像素統計特徵，透過 TF-IDF 編碼並以 LSA 降維至 48 維向量空間，實現從一句話需求快速檢索構圖與氛圍相近的參考圖。|Encodes visual descriptors and pixel stats with TF-IDF and LSA (48 dimensions) to match brief queries to fitting layouts.|視覚記述と画素統計を TF-IDF で符号化し LSA で48次元に圧縮、要望に合う構図を高速検索。",
      input: "视觉描述文本 + 像素特征|視覺描述文本 + 像素特徵|Descriptors + pixel stats|視覚記述 + 画素統計",
      output: "48 维语义检索索引|48 維語義檢索索引|48D LSA vector index|48次元ベクトル索引",
      stack: "TF-IDF · TruncatedSVD / LSA (48D)",
    },
    "WEB / BRIEF INGEST": {
      note: "若用户提供网页链接介绍产品或笔记，Agent 先用浏览器工具实读页面提取真实事实与卖点（严禁编造数据），或接收用户自传参考图（≤8 MB）。|若用戶提供網頁連結介紹產品或筆記，Agent 先用瀏覽器工具實讀頁面提取真實事實與賣點（嚴禁編造數據），或接收用戶自傳參考圖（≤8 MB）。|Reads target web pages via browser tools to ground copy in verified facts, or accepts user-uploaded references (≤8 MB).|対象URLがある場合はブラウザで実ページを読み事実を抽出。ユーザー持込画像（8MB以下）にも対応。",
      input: "目标网址 / 笔记内容 / 自传图|目標網址 / 筆記內容 / 自傳圖|URL / brief / uploaded image|URL・原稿・持込画像",
      output: "核对后的封面标题与文案|核對後的封面標題與文案|Grounded headline & copy|事実確認済み見出し・文案",
      stack: "Browser Reader · Brief Grounding",
    },
    "REF GROUNDING": {
      note: "将 Top-K 选中的参考图真实像素文件（referenced_image_paths）与确认后的主标题、对象和受众绑定，防止仅凭纯文本描述失真。|將 Top-K 選中的參考圖真實像素文件（referenced_image_paths）與確認後的主標題、對象和受眾綁定，防止僅憑純文字描述失真。|Binds the actual reference pixels (referenced_image_paths) with the confirmed headline and subject before generation.|選定した参考画像の生ピクセルと確定文案を結合し、テキストのみの指示による構図崩れを防止。",
      input: "选定参考原图 + 确认文案|選定參考原圖 + 確認文案|Reference image + confirmed copy|参考実画像 + 確定文案",
      output: "带图多模态生成载荷|帶圖多模態生成載荷|Image-grounded prompt payload|画像参照付き生成ペイロード",
      stack: "referenced_image_paths",
    },
    "NATIVE IMAGEGEN": {
      note: "强制调用原生图像生成模型直接输出 3:4 竖版高清 PNG 位图（严禁以 SVG、HTML 或 Canvas 代码拼凑替代），参考原图构图并精准绘制中文主标题。|強制呼叫原生影像生成模型直接輸出 3:4 直式高畫質 PNG 點陣圖（嚴禁以 SVG、HTML 或 Canvas 程式碼拼湊替代），參考原圖構圖並精準繪製中文主標題。|Invokes native ImageGen to render 3:4 portrait PNGs directly (forbidding SVG/HTML substitutes) with crisp Chinese typography.|ネイティブ ImageGen で3:4縦長 PNG を直接生成（SVG/HTML 代替禁止）。構図を保ちつつ日本語/中国語見出しを描画。",
      input: "真实参考图 + 构图/文案指令|真實參考圖 + 構圖/文案指令|Reference pixels + layout brief|参考画像 + 構成指示",
      output: "原生 3:4 竖版 PNG 位图|原生 3:4 直式 PNG 點陣圖|Native 3:4 portrait PNG|3:4 縦長 PNG ビットマップ",
      stack: "Native ImageGen · 3:4 Portrait",
    },
    "BITMAP REGISTRY": {
      note: "校验实际位图文件成功落盘后才正式登记该版本，同时持久化本轮提示词、参考图来源与会话隔离路径（0600 权限与 Origin 校验）。|校驗實際點陣圖文件成功落盤後才正式登記該版本，同時持久化本輪提示詞、參考圖來源與會話隔離路徑（0600 權限與 Origin 校驗）。|Registers a revision only after verifying the PNG bitmap on disk, recording prompt and reference provenance per session.|ビットマップの書き込みを確認した時点で版を登録し、プロンプト・参照元・セッション分離状態を保存。",
      input: "生成的 PNG 位图与生成参数|產生的 PNG 點陣圖與生成參數|Generated PNG + metadata|生成PNGとメタデータ",
      output: "已登记的持久化版本记录|已登記的持久化版本紀錄|Verified version record|検証済み版レコード",
      stack: "Session Isolation · Asset Registry",
    },
    "PNG / vN": {
      note: "按对话轮次保留每次生成的竖版封面 PNG（v1, v2, … vN），用户可在工作台对比历史版本并导出最终大图。|按對話輪次保留每次生成的直式封面 PNG（v1, v2, … vN），用戶可在工作台對比歷史版本並匯出最終大圖。|Stores all generated portrait PNG revisions (v1 … vN) for side-by-side comparison and download.|各ターンの縦長 PNG 版（v1〜vN）を保持し、過去版との比較やダウンロードに対応。",
      input: "通过落盘校验的 PNG 文件|通過落盤校驗的 PNG 檔案|Verified PNG file|検証済み PNG ファイル",
      output: "可回看与下载的版本序列|可回看與下載的版本序列|Versioned cover gallery|版管理された表紙一覧",
      stack: "Versioned PNG Store",
    },
    "ITERATIVE EDIT": {
      note: "修改封面时先用 file_read 回读上一版实际 PNG 图像，将旧图与用户的局部修改诉求一并送入 ImageGen 编辑模式，保持未改动版式稳定。|修改封面時先用 file_read 回讀上一版實際 PNG 影像，將舊圖與用戶的局部修改訴求一併送入 ImageGen 編輯模式，保持未改動版式穩定。|Reads back the prior PNG via file_read and feeds it with edit instructions into ImageGen so untouched layout stays consistent.|修正時は前版の PNG を読み込み、変更指示と合わせて画像編集を実行。未指定部分のレイアウト崩れを抑制。",
      input: "上一版 PNG + 局部修改要求|上一版 PNG + 局部修改要求|Prior PNG + targeted edit|前版 PNG + 修正指示",
      output: "递送至校验层的 vN+1 编辑图|遞送至校驗層的 vN+1 編輯圖|Edited PNG vN+1|編集済み PNG vN+1",
      stack: "file_read + ImageGen Edit",
    },
  },

  vibe: {
    "100 DESIGN SPECS": {
      note: "将 100 套真实参考网站按行业场景、排版系统、字阶比例、色彩令牌与交互特征拆解为独立前端工程（frontend-template-packages）。|將 100 套真實參考網站按行業場景、排版系統、字階比例、色彩權杖與互動特徵拆解為獨立前端工程（frontend-template-packages）。|Deconstructs 100 reference sites by layout, type scale, palette, and interactions into standalone template packages.|100サイトのデザイン規則（組版・文字階層・配色・操作）を分解し、独立フロントエンドパッケージとして収録。",
      input: "百站设计模式与交互观察|百站設計模式與互動觀察|100 reference design audits|100サイトの設計分析",
      output: "100 套独立模板包与说明|100 套獨立範本包與說明|100 standalone packages|100種の独立テンプレート",
      stack: "frontend-template-packages",
    },
    "SHA-256 REGISTRY": {
      note: "为每套模板计算 releaseSha256 版本锁，并在加载 manifest.json 时拦截符号链接、非法路径及超限文件（单文件 ≤180 KB、总源码 ≤250 KB）。|為每套範本計算 releaseSha256 版本鎖，並在載入 manifest.json 時攔截符號連結、非法路徑及超限文件（單檔案 ≤180 KB、總原始碼 ≤250 KB）。|Locks each template with releaseSha256 and enforces symlink, path, and size guards (≤180 KB/file, ≤250 KB total).|各テンプレートに SHA-256 バージョンロックを付与し、シンボリックリンクや容量上限を厳格に検証。",
      input: "manifest.json + 模板文件树|manifest.json + 範本檔案樹|manifest.json + template tree|manifest.json + ソース一式",
      output: "版本锁定的安全源码上下文|版本鎖定的安全原始碼上下文|Version-locked source context|検証済みソースコンテキスト",
      stack: "SHA-256 Lock · lstat Safety Gate",
    },
    "CATALOG & DEMO": {
      note: "提供按受众场景、风格关键词与主色调的多维筛选目录，支持在叠加浏览器画框中直接操作真实响应式 Demo 后再进入定制。|提供按受眾場景、風格關鍵字與主色調的多維篩選目錄，支援在疊加瀏覽器畫框中直接操作真實響應式 Demo 後再進入客製。|Multi-facet catalog filtering by use case, style, and palette with live interactive browser previews.|用途・スタイル・配色で絞り込み、ブラウザ枠内で実際のレスポンシブ動作を試用可能。",
      input: "模板元数据与可运行入口|範本中繼資料與可執行入口|Catalog metadata & demos|メタデータとデモ入口",
      output: "选定的模板 ID 与版本哈希|選定的範本 ID 與版本雜湊|Selected templateId & version|選択テンプレートIDとハッシュ",
      stack: "Next.js · Live Iframe Preview",
    },
    "WEB DESIGN AGENT": {
      note: "读取所选模板真实源码作为设计起点，按用户业务信息与受众进行轻量文案、配色与层级改写，避免千篇一律的三列卡片退化，输出单页 index.html。|讀取所選範本真實原始碼作為設計起點，按用戶業務資訊與受眾進行輕量文案、配色與層級改寫，避免千篇一律的三列卡片退化，輸出單頁 index.html。|Rewrites copy, palette, and hierarchy on top of the chosen template’s design DNA into a self-contained index.html.|選択テンプレートの設計特徴を維持したまま実文言・配色を軽量編集し、単一 index.html を生成。",
      input: "模板源码上下文 + 用户资料|範本原始碼上下文 + 用戶資料|Template context + user brief|テンプレートソース + 利用者情報",
      output: "轻量改写后的完整 index.html|輕量改寫後的完整 index.html|Customized index.html|編集済み index.html",
      stack: "ai-web-design Agent",
    },
    "CHEERIO VALIDATOR": {
      note: "交付前通过 Cheerio 解析 HTML/CSS AST，严格校验 title/viewport 结构、体积 ≤1 MB、零外部 script/link/img、零 srcset 与零 @import，违规直接打回。|交付前透過 Cheerio 解析 HTML/CSS AST，嚴格校驗 title/viewport 結構、體積 ≤1 MB、零外部 script/link/img、零 srcset 與零 @import，違規直接退回。|Parses HTML/CSS via Cheerio to enforce ≤1 MB size, valid viewport, zero external URLs, zero srcset, and zero @import.|Cheerio で HTML/CSS を静的解析し、1MB以下・外部URLゼロ・@importゼロを検証。違反時は差し戻し。",
      input: "候选单页 index.html|候選單頁 index.html|Candidate index.html|候補 index.html",
      output: "校验通过信号或错误码 502|校驗通過信號或錯誤碼 502|Pass or 502 TaskError|合格または 502 差し戻し",
      stack: "Cheerio AST · Zero-External Gate",
    },
    "FFLATE BUNDLER": {
      note: "使用 fflate 在内存中将通过校验的 index.html、完整原模板源码（template-source/）及《设计与修改说明.md》无损打包。|使用 fflate 在記憶體中將通過校驗的 index.html、完整原範本原始碼（template-source/）及《設計與修改說明.md》無損打包。|Packages validated index.html, original template-source/, and modification guide in memory using fflate.|検証済み index.html、元テンプレート一式、改変ガイドを fflate でメモリ内 ZIP 圧縮。",
      input: "通过校验的 HTML + 原模板源码|通過校驗的 HTML + 原範本原始碼|Validated HTML + template source|検証済み HTML + 元ソース",
      output: "内存流式生成的交付 ZIP|記憶體串流產生的交付 ZIP|In-memory ZIP archive|ZIP アーカイブ",
      stack: "fflate · Web Delivery",
    },
    "SELF-CONTAINED HTML": {
      note: "所有样式、脚本与 SVG/Data-URI 图像均内联于单个 index.html，支持键盘焦点导航与 reduced-motion，双击即可离线打开。|所有樣式、腳本與 SVG/Data-URI 影像均內聯於單一 index.html，支援鍵盤焦點導航與 reduced-motion，雙擊即可離線開啟。|Single-file responsive HTML with inline CSS/JS/SVG, keyboard navigation, and reduced-motion support—runs offline.|スタイル・スクリプト・SVG をすべて内包し、キーボード操作や省モーション対応のオフライン完結ページ。",
      input: "打包产物 index.html|打包產物 index.html|Bundled index.html|出力 index.html",
      output: "零依赖可运行响应式网页|零相依可執行響應式網頁|Zero-dependency live page|依存ゼロの静的サイト",
      stack: "Inline HTML5 / CSS3 / JS",
    },
    "SOURCE ZIP + DOC": {
      note: "同步交付完整未删改的 template-source/ 源码目录与修改指引，清晰标注待补充的真实业务项，方便开发者本地继续扩展。|同步交付完整未刪改的 template-source/ 原始碼目錄與修改指引，清晰標註待補充的真實業務項，方便開發者本地繼續擴展。|Includes the untouched template-source/ files and a customization guide noting placeholders for production extension.|元の template-source/ 一式と二次編集ガイドを同梱し、ローカル環境での継続開発に対応。",
      input: "打包产物 ZIP|打包產物 ZIP|Delivery ZIP|納品 ZIP",
      output: "源码目录 + 设计与修改说明|原始碼目錄 + 設計與修改說明|Source tree + README|ソース一式 + 設計説明",
      stack: "template-source/ · Markdown",
    },
  },

  chords: {
    "MP3 + SHA-256": {
      note: "读取输入 MP3 并计算原始文件 SHA-256 指纹与精确时长，解码为 44.1 kHz 双声道 PCM 供模型分离；原 MP3 保留用于最终时间轴同步回放。|讀取輸入 MP3 並計算原始檔案 SHA-256 指紋與精確時長，解碼為 44.1 kHz 雙聲道 PCM 供模型分離；原 MP3 保留用於最終時間軸同步播放。|Hashes original MP3 (SHA-256) and exact duration, decodes 44.1 kHz stereo PCM for separation, and keeps MP3 for playback.|元 MP3 の SHA-256 ハッシュと正確な尺を記録し、分離用の 44.1kHz ステレオ PCM へ復号。再生には元 MP3 を使用。",
      input: "原始 MP3 音频文件|原始 MP3 音訊檔案|Original MP3 file|元の MP3 ファイル",
      output: "44.1 kHz PCM + SHA-256 + 时长|44.1 kHz PCM + SHA-256 + 時長|44.1 kHz PCM + SHA-256|44.1 kHz PCM + SHA-256",
      stack: "FFmpeg · SHA-256 Fingerprint",
    },
    "BS-RoFormer-SW": {
      note: "以 separation-overlap=4 运行 BS-RoFormer-SW，将音频拆分为人声、键盘、吉他、贝斯、鼓与残余六轨；并将五条非人声轨逐采样点相加生成无声伴奏 instrumental.flac。|以 separation-overlap=4 執行 BS-RoFormer-SW，將音訊拆分為人聲、鍵盤、吉他、貝斯、鼓與殘餘六軌；並將五條非人聲軌逐取樣點相加產生無聲伴奏 instrumental.flac。|Runs BS-RoFormer-SW (overlap=4) to split 6 stems and sums the 5 non-vocal stems sample-by-sample into instrumental.flac.|overlap=4 で6ステムに分離し、ボーカル以外の5本をサンプル単位で加算して伴奏 FLAC を生成。",
      input: "44.1 kHz 双声道 PCM|44.1 kHz 雙聲道 PCM|44.1 kHz stereo PCM|44.1 kHz ステレオ PCM",
      output: "6 条分轨 FLAC + 无声伴奏|6 條分軌 FLAC + 無聲伴奏|6 stems + instrumental.flac|6ステム + 伴奏 FLAC",
      stack: "BS-RoFormer-SW · Overlap=4",
    },
    "Transkun": {
      note: "仅读取分离后的键盘音轨（piano.flac），通过 Transkun 估计钢琴音高与起止时间戳，输出保留真实演奏秒数的 piano.mid。|僅讀取分離後的鍵盤音軌（piano.flac），透過 Transkun 估計鋼琴音高與起訖時間戳記，輸出保留真實演奏秒數的 piano.mid。|Transcribes isolated piano.flac into piano.mid with performance-time note-on/note-off timestamps.|分離された鍵盤音源から音高と開始・終了時刻を推定し、piano.mid を出力。",
      input: "piano.flac|piano.flac|piano.flac|piano.flac",
      output: "piano.mid|piano.mid|piano.mid|piano.mid",
      stack: "Transkun · Piano AMT",
    },
    "Tsumugi guitar_v1_5": {
      note: "加载 Tsumugi 专属 guitar_v1_5 权重对吉他音轨独立推理，生成保留吉他声部音高与奏法时值的 guitar.mid。|載入 Tsumugi 專屬 guitar_v1_5 權重對吉他音軌獨立推論，產生保留吉他聲部音高與奏法時值的 guitar.mid。|Runs Tsumugi with guitar_v1_5 weights on the isolated guitar stem to produce guitar.mid.|guitar_v1_5 重みを用いてギター音源を単独推論し、guitar.mid を生成。",
      input: "guitar.flac|guitar.flac|guitar.flac|guitar.flac",
      output: "guitar.mid|guitar.mid|guitar.mid|guitar.mid",
      stack: "Tsumugi · guitar_v1_5",
    },
    "Tsumugi bass_v2": {
      note: "同一套 Tsumugi 推理框架切换为 bass_v2 权重，单独转录贝斯低音声部为 bass.mid，与吉他从输入到输出完全解耦。|同一套 Tsumugi 推論框架切換為 bass_v2 權重，單獨轉錄貝斯低音聲部為 bass.mid，與吉他從輸入到輸出完全解耦。|Switches Tsumugi to bass_v2 weights to transcribe the isolated bass stem into bass.mid independently.|bass_v2 重みに切り替えてベース音源を独立転写し、低音ラインの bass.mid を出力。",
      input: "bass.flac|bass.flac|bass.flac|bass.flac",
      output: "bass.mid|bass.mid|bass.mid|bass.mid",
      stack: "Tsumugi · bass_v2",
    },
    "ADTOF": {
      note: "将鼓音轨转为 44.1 kHz 单声道 WAV 后送入 ADTOF 识别打击事件，生成鼓组 MIDI（drums.mid）用于分轨试听与静音控制。|將鼓音軌轉為 44.1 kHz 單聲道 WAV 後送入 ADTOF 辨識打擊事件，產生鼓組 MIDI（drums.mid）用於分軌試聽與靜音控制。|Converts drums.flac to 44.1 kHz mono WAV and runs ADTOF to transcribe drum hits into drums.mid.|ドラム音源を 44.1kHz モノラル WAV に変換し、ADTOF で打点を検出して drums.mid を生成。",
      input: "drums.flac → 44.1k mono WAV|drums.flac → 44.1k mono WAV|drums.flac → mono WAV|drums.flac → モノラルWAV",
      output: "drums.mid|drums.mid|drums.mid|drums.mid",
      stack: "ADTOF · Drum Transcription",
    },
    "MERT-v2 + SheetSage2": {
      note: "面向实际交付的主和弦路径：在本地 Apple Silicon MLX 环境用 MERT-v2-FullSong 对整首无声伴奏编码时序特征，再由 SheetSage2 解码带时间戳和弦事件（不依赖 MIDI）。|面向實際交付的主和弦路徑：在本機 Apple Silicon MLX 環境用 MERT-v2-FullSong 對整首無聲伴奏編碼時序特徵，再由 SheetSage2 解碼帶時間戳記和弦事件（不依賴 MIDI）。|Customer-delivery chord path: local MLX MERT-v2-FullSong encodes instrumental.flac, and SheetSage2 decodes timed chord events directly from audio.|納品用の主和音経路。ローカル MLX で MERT-v2-FullSong が伴奏を符号化し、SheetSage2 が音声から直接コードを復号。",
      input: "instrumental.flac (无声伴奏)|instrumental.flac (無聲伴奏)|instrumental.flac|instrumental.flac (伴奏)",
      output: "带时间戳的和弦事件候选|帶時間戳記的和弦事件候選|Timestamped chord events|時刻付きコードイベント",
      stack: "MLX · MERT-v2-FullSong · SheetSage2",
    },
    "INTERVAL VALIDATOR": {
      note: "严格校验原曲 SHA-256、模型版本与全曲覆盖率（时长误差 ≤0.15s 且至少 1 个有效和弦），以下一次变化截断前序区间并合并相邻同名和弦。|嚴格校驗原曲 SHA-256、模型版本與全曲覆蓋率（時長誤差 ≤0.15s 且至少 1 個有效和弦），以下一次變化截斷前序區間並合併相鄰同名和弦。|Validates source SHA-256, model revision, and ≤0.15s duration tolerance, merging adjacent identical chords into clean intervals.|原曲ハッシュ・モデル版・長さ誤差0.15秒以内を検証し、連続する同一コード区間を統合。",
      input: "音频和弦事件 + 节拍/MIDI 比对|音訊和弦事件 + 節拍/MIDI 比對|Audio chords + BACHI diff|音声コード + BACHI 比較結果",
      output: "校验通过的 JSON 和弦区间|校驗通過的 JSON 和弦區間|Validated chord intervals JSON|検証済みコード区間 JSON",
      stack: "sheetsage.py · ≤0.15s Guard",
    },
    "Beat This! + BACHI": {
      note: "内部对照路径：Beat This! 在原曲上估计拍点与强拍，结合 MIDI 拍号整理小节网格，再由 BACHI 读取有音符的键盘/吉他/贝斯 MIDI 生成内部对照和弦。|內部對照路徑：Beat This! 在原曲上估計拍點與強拍，結合 MIDI 拍號整理小節網格，再由 BACHI 讀取有音符的鍵盤/吉他/貝斯 MIDI 產生內部對照和弦。|Internal cross-check path: Beat This! estimates beats/downbeats, and BACHI infers reference chords from non-empty pitched MIDIs.|内部検算経路。Beat This! で拍グリッドを推定し、音符のある鍵盤・ギター・ベース MIDI から BACHI が比較用コードを推定。",
      input: "原曲 MP3 + 非空音高 MIDI|原曲 MP3 + 非空音高 MIDI|Original MP3 + pitched MIDIs|原曲 MP3 + 有音高 MIDI",
      output: "beat-grid.json + 内部对照和弦|beat-grid.json + 內部對照和弦|Beat grid & BACHI chords|拍グリッド + BACHI 和音",
      stack: "Beat This! · BACHI",
    },
    "SYNC PLAYER + MIDI": {
      note: "交付前再次核对原曲指纹。播放器依据原曲播放秒数实时检索 JSON 和弦区间，并处理静音轨道降级，提供四轨合奏、独奏、静音与 MIDI 下载。|交付前再次核對原曲指紋。播放器依據原曲播放秒數即時檢索 JSON 和弦區間，並處理靜音軌道降級，提供四軌合奏、獨奏、靜音與 MIDI 下載。|Re-checks source hash at delivery; plays original MP3 synced with chord JSON and 4-track MIDI solo/mute/download controls.|配信時に原曲ハッシュを再確認し、再生時間とコード JSON を同期表示。4楽器のソロ・ミュート・MIDI 出力に対応。",
      input: "MP3 + 4×MIDI + 和弦 JSON|MP3 + 4×MIDI + 和弦 JSON|MP3 + 4 MIDIs + chord JSON|MP3 + 4 MIDI + コード JSON",
      output: "同步交互播放器与 MIDI 包|同步互動播放器與 MIDI 包|Synced multi-track player|同期マルチトラック再生画面",
      stack: "Web Audio · Tone / MIDI Playback",
    },
  },

  ppt: {
    "BRIEF & SEARCH": {
      note: "受控在线检索（每轮预算 ≤4 次搜索、≤8 次页面读取，禁止以摘要冒充正文），将核对后的受众、源材料、讲稿与逐页大纲写入持久化工程。|受控線上檢索（每輪預算 ≤4 次搜尋、≤8 次頁面讀取，禁止以摘要冒充正文），將核對後的受眾、來源素材、講稿與逐頁大綱寫入持久化工程。|Budgeted web research (≤4 searches, ≤8 reads per turn) grounding audience, verified sources, speaker notes, and slide-by-slide outline.|検索予算（検索4回・閲覧8頁以内）内で事実を収集し、対象・出典・原稿・ページ構成を永続プロジェクトへ保存。",
      input: "用户主题与受限检索结果|用戶主題與受限檢索結果|Topic brief & budgeted reads|主題と予算内検索結果",
      output: "持久化逐页大纲与来源记录|持久化逐頁大綱與來源紀錄|Persisted outline & citations|永続化された構成と出典",
      stack: "Budgeted Search · Project State",
    },
    "VISUAL INDEX": {
      note: "按主题与受众检索视觉参考索引，确定色彩搭配、构图节奏与中文字体方案（思源黑体 / 思源宋体 / 霞鹜文楷）。|按主題與受眾檢索視覺參考索引，確定色彩搭配、構圖節奏與中文字體方案（思源黑體 / 思源宋體 / 霞鶩文楷）。|Queries the visual index for palette, layout rhythm, and CJK font pairing (Source Han Sans/Serif, LXGW WenKai).|ビジュアル索引から配色・レイアウト構造・日本語/中国語フォント（思源黒体/明朝等）の設計指針を選択。",
      input: "大纲主题与受众标签|大綱主題與受眾標籤|Outline topic & audience|構成テーマと対象タグ",
      output: "视觉风格与字体配色规范|視覺風格與字體配色規範|Style & typography spec|デザイン・フォント仕様",
      stack: "Visual Style Index · CJK Fonts",
    },
    "OOXML MASTER XML": {
      note: "区分参考样图与原生母版库，直接解析原生 PPTX 母版的 OOXML 结构，读取各版式文本框 ID 与真实字符/行数容量上限，避免盲填溢出。|區分參考樣圖與原生母片庫，直接解析原生 PPTX 母片的 OOXML 結構，讀取各版式文字方塊 ID 與真實字元/行數容量上限，避免盲填溢出。|Parses native PPTX master XML to extract text-slot IDs and true character/line capacity bounds before authoring.|ネイティブ PPTX マスターの XML を直接解析し、各テキスト枠の ID と文字数・行数容量上限を取得。",
      input: "原生母版 PPTX / XML 规范|原生母片 PPTX / XML 規範|Native master PPTX XML|ネイティブマスター XML",
      output: "文本槽位编号与容量约束|文字欄位編號與容量約束|Slot IDs & capacity limits|枠 ID と容量制約",
      stack: "OOXML Parser · Reuse Contract",
    },
    "SLIDE SYNTHESIS": {
      note: "严格保留整套案例母版素材与许可署名，将每页内容写为可编辑的 PowerPoint 原生文本框、表格与数据图表（严禁将整页渲染为静态位图替代）。|嚴格保留整套案例母版素材與許可署名，將每頁內容寫為可編輯的 PowerPoint 原生文字方塊、表格與數據圖表（嚴禁將整頁算繪為靜態點陣圖替代）。|Synthesizes native editable PowerPoint text boxes, tables, and charts while preserving master assets and licenses.|テキスト枠・表・グラフをすべて編集可能なネイティブ OOXML 要素として書き込み（全面画像化を禁止）。",
      input: "逐页大纲 + OOXML 槽位约束|逐頁大綱 + OOXML 欄位約束|Outline + XML slot limits|構成案 + XML 枠制約",
      output: "候选原生可编辑 PPTX|候選原生可編輯 PPTX|Draft editable PPTX|ドラフト編集可能 PPTX",
      stack: "python-pptx / OOXML Synthesis",
    },
    "GEOMETRIC QA": {
      note: "自动化质检脚本逐页校验实测字号、文本行数、文本框边界溢出、元素遮挡与前景/背景对比度，定位具体异常页与违规字段。|自動化質檢腳本逐頁校驗實測字級、文字行數、文字方塊邊界溢出、元素遮擋與前景/背景對比度，定位具體異常頁與違規欄位。|Automated QA inspects every slide for actual font size, line wrapping, bounding-box overflow, overlap, and contrast.|自動検査により各スライドの実フォントサイズ・行数・枠はみ出し・コントラストを検証し問題頁を特定。",
      input: "候选 PPTX 文件|候選 PPTX 檔案|Draft PPTX file|ドラフト PPTX",
      output: "质检报告（通过或异常页清单）|質檢報告（通過或異常頁清單）|Pass or per-slide failure report|検査レポート（合格/不合格頁）",
      stack: "Geometric & Contrast QA",
    },
    "LOCAL REPAIR": {
      note: "根据质检报告仅对溢出或对比度不达标的页面执行局部布局重构、精简文案或调整字重/槽位，完成后触发复检闭环直至全页通过。|根據質檢報告僅對溢出或對比度不達標的頁面執行局部版面重構、精簡文案或調整字重/欄位，完成後觸發複檢閉環直至全頁通過。|Applies targeted layout or copy repairs only to failing slides and re-runs geometric QA until every page passes.|検査不合格のスライドのみ局所的にレイアウト調整や文言圧縮を行い、全ページ合格まで再検査ループを実行。",
      input: "异常页索引与溢出细节|異常頁索引與溢出細節|Failing slide diagnostics|不合格スライド診断情報",
      output: "修正后的 PPTX 送回复检|修正後的 PPTX 送回複檢|Repaired PPTX for re-check|修復済み PPTX（再検査へ）",
      stack: "Targeted Slide Repair",
    },
    "EDITABLE PPTX": {
      note: "保存通过全部几何质检的可编辑 PPTX 交付文件，保留完整讲稿（Speaker Notes）、原生图表与可追踪工程文件。|儲存通過全部幾何質檢的可編輯 PPTX 交付檔案，保留完整講稿（Speaker Notes）、原生圖表與可追蹤工程檔案。|Saves the verified editable PPTX with full speaker notes, native charts, and retained source project.|全検査を通過した編集可能 PPTX を発表者ノート・ネイティブグラフ付きで保存。",
      input: "通过全页 QA 的 PPTX|通過全頁 QA 的 PPTX|QA-verified PPTX|QA 合格済み PPTX",
      output: "最终交付 PPTX + 讲稿工程|最終交付 PPTX + 講稿工程|Final editable PPTX & notes|納品 PPTX・発表原稿",
      stack: "ppt_publish · Native PPTX",
    },
    "PNG + PDF RENDER": {
      note: "以最终交付 PPTX 为唯一输入渲染逐页 PNG 预览图与参考 PDF，保证预览图与下载文件的版面完全一致。|以最終交付 PPTX 為唯一輸入算繪逐頁 PNG 預覽圖與參考 PDF，保證預覽圖與下載檔案的版面完全一致。|Renders per-slide PNG previews and a reference PDF directly from the delivered PPTX so previews match the download.|納品 PPTX 自体から各頁 PNG プレビューと PDF を生成し、画面プレビューと実ファイルの完全一致を保証。",
      input: "最终交付 PPTX|最終交付 PPTX|Final delivered PPTX|納品 PPTX",
      output: "逐页 PNG 预览 + PDF|逐頁 PNG 預覽 + PDF|Per-slide PNGs + PDF|各頁 PNG + PDF",
      stack: "LibreOffice / Renderer · PDF",
    },
  },

  genchi: {
    "CONTROLLER LEASE": {
      note: "Controller 基于 PostgreSQL 维护任务租约（lease）、有界唤醒与防惊群错峰调度，遵循“至少一次投递 + 下游幂等写入”原则，保障长周期稳定抓取。|Controller 基於 PostgreSQL 維護任務租約（lease）、有界喚醒與防驚群錯峰排程，遵循「至少一次投遞 + 下游冪等寫入」原則，保障長週期穩定抓取。|PostgreSQL-backed Controller manages task leases, bounded wakeups, and staggered schedules with at-least-once delivery.|PostgreSQL 上でリース制御と分散スケジューリングを管理し、少なくとも1回の配信と下流の冪等書き込みを保証。",
      input: "config/sources.yaml 不可变源定义|config/sources.yaml 不可變源定義|Immutable sources.yaml|sources.yaml 定義",
      output: "带租约的采集任务分派|帶租約的擷取任務分派|Leased fetch assignments|リース付き収集タスク",
      stack: "AllFeeds Controller · PostgreSQL",
    },
    "WORKER + CAMOUFOX": {
      note: "Worker 运行内置与 Genchi 专属 Fetcher 插件；针对 X 等强反爬或登录态来源启用私有 Camoufox 浏览器适配器，并执行 SSRF 防护与重定向失败关闭校验。|Worker 執行內建與 Genchi 專屬 Fetcher 外掛；針對 X 等強反爬或登入態來源啟用私有 Camoufox 瀏覽器轉接器，並執行 SSRF 防護與重新導向失敗關閉校驗。|Workers run domain fetchers and a private Camoufox browser adapter for authenticated X sources with fail-closed SSRF guards.|専用フェッチャーと認証済み Camoufox ブラウザアダプターで収集し、SSRF 対策とリダイレクト検証を強制。",
      input: "租约任务 + 凭证引用|租約任務 + 憑證引用|Leased task + env credentials|リースタスク + 認証参照",
      output: "幂等落盘的原始采集响应|冪等落盤的原始擷取回應|Idempotent raw fetch payload|冪等保存された生データ",
      stack: "AllFeeds Worker · Camoufox",
    },
    "RAW SNAPSHOTS": {
      note: "将采集到的原始公告文本、URL 与观测版本号写入 allfeeds 原始库，严格隔离于下游精选库；原稿更新时可追溯历次观测变更。|將擷取到的原始公告文本、URL 與觀測版本號寫入 allfeeds 原始庫，嚴格隔離於下游精選庫；原稿更新時可追溯歷次觀測變更。|Persists raw announcement text, URLs, and observed versions in the isolated allfeeds schema for diffing updates.|告知原文・URL・観測バージョンを独立した allfeeds スキーマへ保存し、公式更新時の差分追跡を可能に。",
      input: "原始 HTML / JSON / 推文文本|原始 HTML / JSON / 推文文本|Raw HTML / JSON / post text|生テキスト・URL",
      output: "版本化原文快照 (allfeeds)|版本化原文快照 (allfeeds)|Versioned raw snapshots|版管理済み原文スナップショット",
      stack: "PostgreSQL (allfeeds schema)",
    },
    "GLOSSARY LLM": {
      note: "每次 LLM 抽取与相关性判定均强制注入 glossary_prompt() 术语表，从同源公告中并行拆解演出场次（艺人/会场）与多轮票务窗口（抽选/先行/入金截止）。|每次 LLM 抽取與相關性判定均強制注入 glossary_prompt() 術語表，從同源公告中並行拆解演出場次（藝人/會場）與多輪票務視窗（抽選/先行/付款截止）。|Injects glossary_prompt() into every LLM extraction call to split performances and multi-round ticket deadlines while retaining source spans.|全抽出処理に glossary_prompt() を注入し、公演情報と複数回の抽選・入金締切を原文根拠付きで構造化。",
      input: "原文快照 + glossary.json|原文快照 + glossary.json|Raw snapshot + glossary.json|原文 + 用語集辞書",
      output: "候选场次与票务阶段记录|候選場次與票務階段紀錄|Candidate shows & ticket stages|公演候補・チケット段階データ",
      stack: "genchi_normalizer · glossary_prompt()",
    },
    "TIME PRECISION": {
      note: "严格区分三种时间精度：TIME 保留 IANA 时区与当时 UTC 偏移；DATE 仅保留当地日期并明示时间待定；TBD 禁止捏造具体时刻。|嚴格區分三種時間精度：TIME 保留 IANA 時區與當時 UTC 偏移；DATE 僅保留當地日期並明示時間待定；TBD 禁止捏造具體時刻。|Enforces TIME (with IANA timezone), DATE (local date only), and TBD precision so ambiguous notices never fabricate timestamps.|TIME（IANA タイムゾーン付）・DATE（日付のみ）・TBD を厳格に区別し、曖昧な告知からの時刻捏造を防止。",
      input: "提取的原始日期时间片段|提取的原始日期時間片段|Extracted date/time expressions|抽出済み日時表現",
      output: "带精度标记的规范时间结构|帶精度標記的規範時間結構|Precision-tagged timestamps|精度タグ付き時刻データ",
      stack: "time.ts · Precision Contract",
    },
    "ENTITY & CONFLICT": {
      note: "执行艺人、巡演与场馆名寄せ（Entity Matching），并对多来源的日期/场次进行一致性核验；发现来源冲突或抽取不确定时立即标记，绝不静默覆盖。|執行藝人、巡演與場館歸戶（Entity Matching），並對多來源的日期/場次進行一致性核驗；發現來源衝突或抽取不確定時立即標記，絕不靜默覆蓋。|Matches artists, tours, and venues while cross-checking dates across sources; uncertain or conflicting records never auto-publish.|アーティスト・会場の名寄せと複数出典間の日時整合性を検証し、矛盾や不確実な候補を即座に検知。",
      input: "候选场次、票务窗口与精度|候選場次、票務視窗與精度|Candidate records & precision|候補レコード・時間精度",
      output: "已核验记录或冲突候选|已核驗紀錄或衝突候選|Verified records or conflicts|検証済み記録または競合候補",
      stack: "matching.py · quality.py",
    },
    "REVIEW QUEUE": {
      note: "冲突候选携带原文片段与来源 ID 进入人工审核队列（batch_review / jev_review），支持管理员审校放行并永久保留人工覆盖标记（editor overrides）。|衝突候選攜帶原文片段與來源 ID 進入人工審核佇列（batch_review / jev_review），支援管理員審校放行並永久保留人工覆蓋標記（editor overrides）。|Routes conflicting candidates with source snippets to an admin review queue that preserves explicit editor overrides.|競合候補を原文根拠付きで審査キューへ送り、管理者による修正（editor override）を恒久保持。",
      input: "冲突候选 + 原文证据片段|衝突候選 + 原文證據片段|Conflicting candidate + evidence|競合候補 + 原文根拠",
      output: "人工核验后的放行记录|人工核驗後的放行紀錄|Editor-approved records|審査承認済みレコード",
      stack: "batch_review.py · Admin UI",
    },
    "PRODUCT API": {
      note: "实现严格的三库边界：raw 在 allfeeds、精选目录在 genchi、账户与通知在 genchi_private；Next.js 前端永不直连写库，所有写操作经同源 Origin 代理并受原子限流保护。|實現嚴格的三庫邊界：raw 在 allfeeds、精選目錄在 genchi、帳戶與通知在 genchi_private；Next.js 前端永不直連寫庫，所有寫操作經同源 Origin 代理並受原子限流保護。|Enforces 3-schema isolation (allfeeds / genchi / genchi_private); Next.js accesses read models via a same-origin rate-limited proxy.|生データ・精選・個人情報の3スキーマ分離を徹底し、Next.js からは同一オリジン保護プロキシ経由で参照。",
      input: "已核验精选数据 (genchi)|已核驗精選資料 (genchi)|Curated genchi records|検証済み genchi データ",
      output: "Schema 1.10 公共与账户接口|Schema 1.10 公共與帳戶介面|Schema 1.10 Product APIs|Schema 1.10 Product API",
      stack: "genchi_product · 3-Schema Isolation",
    },
    "CALENDAR + .ICS": {
      note: "以 no-store 实时响应避免截止变更被缓存延误，区分开演日与抽选/入金截止节点，并提供未来 90 天活动与行动的标准化 .ics 日历订阅导出。|以 no-store 即時回應避免截止變更被快取延誤，區分開演日與抽選/付款截止節點，並提供未來 90 天活動與行動的標準化 .ics 日曆訂閱匯出。|Serves no-store real-time calendars distinguishing show dates from lottery/payment deadlines, plus a 90-day .ics feed.|no-store で最新の締切変更を反映し、公演日と抽選/入金締切を分離表示。90日分の .ics 購読にも対応。",
      input: "date_basis=event_local / 账户时区|date_basis=event_local / 帳戶時區|event_local or account tz|現地時刻またはアカウントTZ",
      output: "日程视图与 90 天 .ics 日历|日程檢視與 90 天 .ics 日曆|Live calendar & 90d .ics|日程ビューと90日 .ics",
      stack: "Next.js 15 · no-store · iCalendar",
    },
    "ASK RAG + FALLBACK": {
      note: "AskHero 问答先检索相关活动记录与原文依据再组织回答（全站共享每 3600 秒限额）；当模型调用异常时自动降级回退至 Prisma 只读全文检索（SearchDocument），保证信息不中断。|AskHero 問答先檢索相關活動紀錄與原文依據再組織回答（全站共享每 3600 秒限額）；當模型呼叫異常時自動降級回退至 Prisma 唯讀全文檢索（SearchDocument），保證資訊不中斷。|AskHero retrieves curated records and source spans before answering, falling back to read-only Prisma SearchDocument text search if models fail.|AskHero が関連記録と原文を検索して回答を生成。モデル障害時は Prisma 読み取り専用検索へ自動フォールバック。",
      input: "用户演出提问 + 检索上下文|用戶演出提問 + 檢索上下文|User query + retrieved records|質問 + 検索コンテキスト",
      output: "带原文公告出处的回答|帶原文公告出處的回答|Source-cited answer or fallback|出典付き回答または原文検索",
      stack: "ask_agent.py · Prisma Fallback",
    },
  },
};

export const chordComparison = {
  title:
    "节拍和 MIDI 如何参与另一条和弦分析路径？|節拍與 MIDI 如何參與另一條和弦分析路徑？|How do beats and MIDI contribute a second chord reading?|拍と MIDI を使う別のコード解析はどう働く？",
  beats:
    "Beat This! 在原曲上估计拍点与强拍，再结合 MIDI 拍号整理小节位置。|Beat This! 從原曲估計拍點與強拍，再搭配 MIDI 拍號整理小節位置。|Beat This! estimates beats and downbeats from the original recording. The MIDI time signature helps place the bar lines.|Beat This! が原曲から拍と小節頭を推定し、MIDI の拍子と合わせて小節の位置を整える。",
  midi:
    "BACHI 结合这份节拍网格与键盘、吉他、贝斯中有音符的 MIDI 轨生成一份内部和弦结果。鼓轨不提供音高。这份结果用于对照，播放器采用上图中从伴奏识别并校验的和弦区间。|BACHI 結合這份拍點網格與鍵盤、吉他、貝斯中含音符的 MIDI 軌，產生供內部比對的和弦結果。鼓軌不提供音高。播放器使用上圖中由伴奏辨識並核驗的和弦區間。|BACHI uses that beat grid and the nonempty pitched MIDI tracks from piano, guitar and bass for an internal chord estimate. Drums contribute no pitches. The player displays the validated intervals from the backing-track path above.|BACHI はこの拍グリッドと、鍵盤・ギター・ベースのうち音符のある MIDI から内部比較用のコードを推定する。ドラムは音高の入力に含めない。プレーヤーには上図の伴奏経路で検証したコード区間を表示する。",
};
