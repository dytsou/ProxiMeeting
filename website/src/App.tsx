import type { Content } from './content'
import { DOWNLOAD, REPO } from './content'
import { CopyCommand } from './CopyCommand'

type Props = Readonly<{ content: Content }>

export function App({ content: c }: Props) {
  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <div className="desktop">
        <MenuBar content={c} />
        <main id="main" className="hero">
          <h1>{c.hero.title}</h1>
          <p>{c.hero.text}</p>
          <p className="actions">
            <a className="button" href={DOWNLOAD}>{c.hero.download}</a>
            <a className="quiet" href="#install">{c.hero.homebrew}</a>
          </p>
          <p className="req">{c.hero.requirements}</p>
        </main>
      </div>

      <section id="day" className="day">
        <h2>{c.day.title}</h2>
        <ol>
          {c.day.rows.map((row) => (
            <li key={row.time}>
              <time dateTime={row.time}>{row.time}</time>
              <div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="facts">
        {[c.links, c.privacy].map((fact) => (
          <div key={fact.title}>
            <h2>{fact.title}</h2>
            <p>{fact.text}</p>
          </div>
        ))}
      </section>

      <section id="install" className="install">
        <h2>{c.install.title}</h2>
        <p>{c.install.homebrew}</p>
        <CopyCommand
          command="brew install --cask dytsou/proximeeting/proximeeting"
          label={c.install.copy}
          copied={c.install.copied}
          failed={c.install.copyFailed}
        />
        <p>{c.install.zip}</p>
        <h3>{c.install.firstTitle}</h3>
        <ol className="steps">
          <li>{c.install.verify}</li>
          <li>{c.install.find}</li>
          <li>{c.install.grant}</li>
        </ol>
        <p>{c.install.google}</p>
      </section>

      <footer>
        <span>© 2026 dytsou</span>
        <a href={`${REPO}/blob/main/LICENSE`}>{c.footer.license}</a>
        <a href={`${REPO}/releases`}>{c.footer.releases}</a>
        <a href={`${REPO}/issues`}>{c.footer.issues}</a>
      </footer>
    </>
  )
}

/** The site header doubles as a Mac menu bar, with the app's real panel hanging from its item. */
function MenuBar({ content: c }: Props) {
  return (
    <header className="menubar">
      <a className="brand" href={c.path}>
        <img src="/icon.png" alt="" width={20} height={20} />
        <span>ProxiMeeting</span>
      </a>
      <nav aria-label={c.nav.label}>
        <a href="#day">{c.nav.day}</a>
        <a href="#install">{c.nav.install}</a>
        <a href={REPO}>GitHub</a>
        <a href={c.other.path} hrefLang={c.other.lang} lang={c.other.lang}>{c.other.name}</a>
      </nav>
      <div className="tray">
        <div className="item" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3">
            <rect x="2" y="3" width="12" height="11" rx="1.5" />
            <path d="M2 6h12M5 1.500v3M11 1.500v3" />
          </svg>
          <span>
            <small>10:00 – 10:30</small>
            <b>{c.menuBar.meeting}</b>
          </span>
        </div>
        <img className="panel" src={c.panel.src} width={732} height={784} fetchPriority="high" alt={c.panel.alt} />
        <span className="clock" aria-hidden="true">{c.menuBar.clock}</span>
      </div>
    </header>
  )
}
