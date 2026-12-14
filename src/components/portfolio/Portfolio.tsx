import Image from "next/image";
import { PROJECTS, THEMES } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { PortfolioMessages } from "@/i18n/messages";
import LanguageSelect from "./SiteChrome";
import ProjectCase from "./ProjectCase";
import ScrollHeader from "./ScrollHeader";
import styles from "./portfolio.module.css";

const EMAIL = "yqh611@gmail.com";

function Arrow({ external = false }: { external?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={external ? "M6 18 18 6M6 6h12v12" : "M5 12h14m-6-6 6 6-6 6"} /></svg>;
}

export default function Portfolio({ locale, copy }: { locale: Locale; copy: PortfolioMessages }) {
  return <div className={styles.root} id="top">
    <a className={styles.skipLink} href="#main">{copy.nav.skip}</a>
    <main id="main">
      <section className={styles.identity} id="intro" aria-labelledby="name">
        <h1 id="name" tabIndex={-1}>Evan Yang</h1>
        <p className={styles.role}>{copy.profile.role}</p>
        <div className={styles.byline}><span>{copy.profile.location}</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      </section>
      <ScrollHeader>
        <a href="#top" className={styles.wordmark} aria-label={copy.nav.home}>
          <Image src="/brand/evan-logo.png" alt="" width={36} height={36} priority />Evan Yang
        </a>
        <nav aria-label={copy.nav.label}>
          <a href="#work">{copy.nav.work}</a><a href="#about">{copy.nav.about}</a><a href="#contact">{copy.nav.contact}</a>
        </nav>
        <LanguageSelect locale={locale} label={copy.nav.language} />
      </ScrollHeader>
      <section className={styles.work} id="work" aria-labelledby="work-title">
        <span id="ai-agent" className={styles.workAnchor} aria-hidden="true" />
        <div className={styles.sectionRail}>
          <h2 className={styles.sectionTitle} id="work-title">{copy.work.title}</h2>
          <nav className={styles.themeNav} aria-label={copy.work.index}>{THEMES.map(theme => <a key={theme.id} href={`#work-${theme.id}`} lang="en">{theme.title}<Arrow /></a>)}</nav>
        </div>
        <div className={styles.cases}>{THEMES.map(theme => <section className={styles.theme} key={theme.id} id={`work-${theme.id}`} aria-labelledby={`heading-${theme.id}`}>
          {theme.id === "builders" && <span id="qimiao" aria-hidden="true" />}
          <h3 id={`heading-${theme.id}`} lang="en">{theme.title}</h3>
          {PROJECTS.filter(project => project.theme === theme.id).map(project =>
            <ProjectCase locale={locale} key={project.id} project={project} copy={copy.projects[project.id]} labels={copy.work} />
          )}
        </section>)}</div>
      </section>
      <section id="about" className={styles.about} aria-labelledby="about-title">
        <h2 className={`${styles.sectionTitle} ${styles.sectionRail}`} id="about-title">{copy.nav.about}</h2>
        <div className={styles.aboutBody}>
          {copy.profile.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
      <section className={styles.contact} id="contact" aria-labelledby="contact-title">
        <div className={styles.contactCopy}><h2 className={`${styles.sectionTitle} ${styles.sectionRail}`} id="contact-title">{copy.contact.title}</h2><p>{copy.contact.body}</p></div>
        <a href={`mailto:${EMAIL}`} className={styles.mail}>{EMAIL}<Arrow /></a>
      </section>
    </main>
    <footer className={styles.footer}>
      <span>Evan Yang</span>
    </footer>
  </div>;
}
