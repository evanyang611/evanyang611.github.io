import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { ViewId } from "@/content/projects";
import { Context, type CaseCopy, type Labels, type ViewCopy } from "./replicas/shared";
import { LogicDuo, EventJournal, ForeArena, Councia } from "./replicas/Investors";
import { VideoStudio, CoverStudio, VibeLibrary, SlideStudio } from "./replicas/Studios";
import { ChordDesk, Genchi } from "./replicas/Music";
import "./replicas/interfaces.css";
export { Glyph } from "./replicas/Glyph";
export type { CaseCopy };
const views = {
  logicduo: LogicDuo,
  luojilongxia: EventJournal,
  forearena: ForeArena,
  councia: Councia,
  video: VideoStudio,
  cover: CoverStudio,
  vibe: VibeLibrary,
  chords: ChordDesk,
  ppt: SlideStudio,
  genchi: Genchi,
} satisfies Record<ViewId, React.ComponentType>;
export default function ProductReplica({
  view,
  copy,
  labels,
  locale,
  live = false,
}: {
  view: ViewId;
  copy: ViewCopy;
  labels: Labels;
  locale: Locale;
  live?: boolean;
}) {
  const [choice, setChoice] = useState(0),
    [notice, setNotice] = useState(false);
  const Surface = views[view];
  return (
    <Context.Provider
      value={{
        view,
        copy,
        labels,
        locale,
        live,
        choice,
        pick: (i) => {
          setChoice(i);
          setNotice(false);
        },
        tell: () => setNotice(true),
      }}
    >
      <div
        className="product-replica"
        data-view={view}
        data-mode={live ? "live" : "cover"}
        data-choice={choice}
        aria-hidden={live ? undefined : true}
      >
        <div className="replica-surface">
          <Surface />
        </div>
        {live && (
          <span className="replica-status" role="status">
            {notice ? labels.local : ""}
          </span>
        )}
      </div>
    </Context.Provider>
  );
}
