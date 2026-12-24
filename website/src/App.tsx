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
          {c.day.rows.map(([time, [title, text]]) => (
            <li key={time}>
              <time dateTime={time}>{time}</time>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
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
          <CalendarIcon />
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

/** Matches the calendar icon the app shows in the menu bar. */
function CalendarIcon() {
  return (
    <svg viewBox="0 0 292 270" width="17" height="16" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M44 0H248a44 44 0 0 1 44 44V226a44 44 0 0 1-44 44H44a44 44 0 0 1-44-44V44A44 44 0 0 1 44 0ZM41 67a18 18 0 0 0-18 18V228a18 18 0 0 0 18 18H251a18 18 0 0 0 18-18V85a18 18 0 0 0-18-18Z"
      />
      <path d="M111 98h22v22h-22ZM160 98h22v22h-22ZM208 98h22v22h-22ZM62 146h22v22h-22ZM111 146h22v22h-22ZM160 146h22v22h-22ZM208 146h22v22h-22ZM62 194h22v22h-22ZM111 194h22v22h-22ZM160 194h22v22h-22Z" />
    </svg>
  )
}
