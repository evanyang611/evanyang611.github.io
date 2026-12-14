"use client";

import type { Locale } from "@/i18n/config";
import { useRef, useState } from "react";
import { markFor, type Project } from "@/content/projects";
import type { PortfolioMessages } from "@/i18n/messages";
import Image from "next/image";
import ProductReplica, { Glyph, type CaseCopy } from "./ProductReplica";
import page from "./portfolio.module.css";
import css from "./project-case.module.css";

import EngineeringPlate from "./diagrams/EngineeringPlate";

function splitLead(text: string): [string, string] | null {
  const match = text.match(/^([^。]+。|.+?\.(?=\s))([\s\S]*)$/);
  return match ? [match[1], match[2]] : null;
}

export default function ProjectCase({
  project,
  locale,
  copy,
  labels,
}: {
  project: Project;
  locale: Locale;
  copy: CaseCopy;
  labels: PortfolioMessages["work"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [isOpen, setOpen] = useState(false);
  const view = project.view,
    v = copy.detail;
  const cid = "case-" + project.id;
  const leadParts = splitLead(copy.product);
  const open = (button: HTMLButtonElement) => {
    const d = dialog.current;
    if (!d || d.open) return;
    opener.current = button;
    setOpen(true);
    d.showModal();
    d.scrollTop = 0;
    d.querySelector<HTMLButtonElement>("[data-close]")?.focus({ preventScroll: true });
  };
  return (
    <article id={project.id} data-project-id={project.id} className={page.project}>
      <div className={page.caseCopy}>
        <h4>
          <button
            type="button"
            className={css.titleButton}
            aria-haspopup="dialog"
            aria-controls={cid}
            onClick={(e) => open(e.currentTarget)}
          >
            {copy.title}
            <Glyph name="arrow" />
          </button>
        </h4>
        <p>
          {leadParts ? (
            <>
              <strong className={css.productLead}>{leadParts[0]}</strong>
              {leadParts[1]}
            </>
          ) : (
            copy.product
          )}
        </p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={css.siteLink}
        >
          {project.displayUrl}
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      </div>
      <figure className={css.cover}>
        <ProductReplica locale={locale} view={view} copy={v} labels={labels} />
        <button
          className={css.coverButton}
          type="button"
          aria-label={labels.open + " · " + copy.title}
          aria-haspopup="dialog"
          aria-controls={cid}
          onClick={(e) => open(e.currentTarget)}
        />
      </figure>
      <dialog
        ref={dialog}
        id={cid}
        className={css.dialog}
        aria-labelledby={cid + "-title"}
        onClose={() => {
          setOpen(false);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          const d = e.currentTarget;
          if (e.target !== d) return;
          const b = d.getBoundingClientRect();
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            d.close();
        }}
      >
        <div className={css.dialogBar}>
          <span>
            {labels.detailTitle} <i>/</i>{" "}
            {project.theme === "builders" ? "longxia.sale" : copy.title}
          </span>
          <button
            type="button"
            data-close
            onClick={() => dialog.current?.close()}
            aria-label={labels.close}
          >
            <Glyph name="close" />
          </button>
        </div>
        <div className={css.paper}>
          <div className={css.caseHead}>
            <Image src={markFor(view)} width={42} height={42} alt="" unoptimized />
            <h2 id={cid + "-title"}>{copy.title}</h2>
          </div>
          <div className={css.previewFrame}>
            <ProductReplica locale={locale} key={view} view={view} copy={v} labels={labels} live />
          </div>
          <p className={css.caption}>{labels.hint}</p>
          <div className={css.detailPart}>
            <h3>{labels.about}</h3>
            <dl className={css.story}>
              {(["definition", "usage", "strength", "tech"] as const).map((k) => (
                <div key={k} className={css.storyItem}>
                  <dt>{labels.storyLabels[k]}</dt>
                  <dd>{v.story[k]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={css.detailPart}>
            <h3>{labels.flow}</h3>
            {isOpen && <EngineeringPlate key={view} view={view} locale={locale} steps={v.steps} />}
          </div>
        </div>
      </dialog>
      <noscript>
        <details>
          <summary>{labels.open}</summary>
          <div>
            <strong>{v.name}</strong>
            <dl>
              {(["definition", "usage", "strength", "tech"] as const).map((k) => (
                <div key={k}>
                  <dt>{labels.storyLabels[k]}</dt>
                  <dd>{v.story[k]}</dd>
                </div>
              ))}
            </dl>
            <ol>
              {v.steps.map((s) => (
                <li key={s.title}>
                  {s.title} — {s.body}
                </li>
              ))}
            </ol>
          </div>
        </details>
      </noscript>
    </article>
  );
}
