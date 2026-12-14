export const THEMES = [
  { id: "investors", title: "AI for investors" },
  { id: "builders", title: "AI for builders" },
  { id: "acgers", title: "AI for ACGers" },
] as const;

export const PROJECTS = [
  { id: "logicduo", theme: "investors", view: "logicduo", url: "https://logicduo.com/", displayUrl: "logicduo.com" },
  { id: "luojilongxia-api", theme: "investors", view: "luojilongxia", url: "https://luojilongxia.com/", displayUrl: "luojilongxia.com" },
  { id: "forearena", theme: "investors", view: "forearena", url: "https://forearena.com/", displayUrl: "forearena.com" },
  { id: "councia", theme: "investors", view: "councia", url: "https://councia.com/", displayUrl: "councia.com" },
  { id: "video", theme: "builders", view: "video", url: "https://longxia.sale/video-workbench", displayUrl: "longxia.sale/video-workbench" },
  { id: "xhs-cover", theme: "builders", view: "cover", url: "https://longxia.sale/xhs-studio", displayUrl: "longxia.sale/xhs-studio" },
  { id: "vibe-coding", theme: "builders", view: "vibe", url: "https://longxia.sale/vibe-coding", displayUrl: "longxia.sale/vibe-coding" },
  { id: "chords", theme: "builders", view: "chords", url: "https://longxia.sale/ai-chord-analysis", displayUrl: "longxia.sale/ai-chord-analysis" },
  { id: "ppt", theme: "builders", view: "ppt", url: "https://longxia.sale/products/ppt-maker", displayUrl: "longxia.sale/products/ppt-maker" },
  { id: "genchi", theme: "acgers", view: "genchi", url: "https://genchi.news/", displayUrl: "genchi.news" },
] as const;
export type Project = (typeof PROJECTS)[number];
export type ProjectId = Project["id"];
export type ViewId = Project["view"];

export function markFor(view: ViewId) {
  if (view === "genchi") return "/project-marks/genchi.webp";
  const name = ["logicduo", "luojilongxia", "forearena", "councia"].includes(view) ? view : "qimiao";
  return `/project-marks/${name}.svg`;
}
