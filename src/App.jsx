import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={content.brand.name}>
        <span className="brand-mark" aria-hidden="true">W</span>
        <span className="brand-copy">
          <strong>{content.brand.name}</strong>
          <small>{content.brand.tagline}</small>
        </span>
      </a>
      <nav className="site-nav" aria-label={content.navigation.label}>
        {content.navigation.links.map((link) => (
          <a href={link.href} key={link.href}>{link.label}</a>
        ))}
      </nav>
      <a className="header-action" href="#curation">
        {content.navigation.action}
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {content.hero.eyebrow}
        </p>
        <h1>{content.hero.title}</h1>
        <p className="hero-description">{content.hero.description}</p>
        <a className="button button-primary" href="#waitlist">
          {content.hero.action}
          <span aria-hidden="true">↗</span>
        </a>
        <p className="hero-footnote">{content.hero.visualNote}</p>
      </div>
      <div className="hero-art" role="img" aria-label={content.hero.visualLabel}>
        <div className="art-sun" />
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-hill art-hill-back" />
        <div className="art-hill art-hill-front" />
        <div className="art-card">
          <span className="art-card-index">{content.hero.stamps[0]}</span>
          <span className="art-card-symbol" aria-hidden="true">✳</span>
          <span className="art-card-index">{content.hero.stamps[1]}</span>
        </div>
        <span className="art-caption">{content.hero.visualLabel}</span>
      </div>
    </section>
  )
}

function Curation() {
  return (
    <section className="content-section curation-section" id="curation">
      <SectionHeading
        eyebrow={content.curation.eyebrow}
        title={content.curation.title}
        description={content.curation.description}
        centered
      />
      <div className="curation-grid">
        {content.curation.items.map((item, index) => (
          <article className={`curation-card curation-card-${index + 1}`} key={item.category}>
            <div className="card-topline">
              <span className="card-index">0{index + 1}</span>
              <span className="card-icon" aria-hidden="true">{item.icon}</span>
            </div>
            <div>
              <h3>{item.category}</h3>
              <p>{item.description}</p>
            </div>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function Timing() {
  return (
    <section className="content-section timing-section" id="timing">
      <div className="timing-copy">
        <SectionHeading
          eyebrow={content.timing.eyebrow}
          title={content.timing.title}
          description={content.timing.description}
        />
        <p className="timing-note">{content.timing.note}</p>
      </div>
      <div className="season-window" aria-label={content.timing.visualLabel}>
        <div className="season-window-head">
          <span className="window-dot" aria-hidden="true" />
          <span>{content.timing.visualLabel}</span>
        </div>
        <div className="season-window-content">
          <div className="timeline-row">
            <span className="timeline-marker timeline-marker-start" aria-hidden="true">✳</span>
            <div className="timeline-copy">
              <span>{content.timing.labels[0]}</span>
              <strong>{content.timing.startLabel}</strong>
            </div>
            <span className="timeline-tag">{content.timing.startStatus}</span>
          </div>
          <div className="timeline-track" aria-hidden="true">
            <span />
          </div>
          <div className="timeline-row">
            <span className="timeline-marker timeline-marker-end" aria-hidden="true">✦</span>
            <div className="timeline-copy">
              <span>{content.timing.labels[1]}</span>
              <strong>{content.timing.endLabel}</strong>
            </div>
            <span className="timeline-tag timeline-tag-end">{content.timing.endStatus}</span>
          </div>
        </div>
        <div className="season-window-footer">
          <span aria-hidden="true">↗</span>
          <span>{content.timing.footer}</span>
        </div>
      </div>
    </section>
  )
}

function HowToExplore() {
  return (
    <section className="content-section explore-section" id="how-to">
      <SectionHeading
        eyebrow={content.howTo.eyebrow}
        title={content.howTo.title}
        description={content.howTo.description}
        centered
      />
      <div className="explore-grid">
        {content.howTo.items.map((item) => (
          <article className="explore-card" key={item.number}>
            <div className="explore-card-top">
              <span className="explore-icon" aria-hidden="true">{item.icon}</span>
              <span className="card-index">{item.number}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="content-section faq-section" id="faq">
      <div className="faq-intro">
        <SectionHeading eyebrow={content.faq.eyebrow} title={content.faq.title} />
        <span className="faq-sparkle" aria-hidden="true">✳</span>
      </div>
      <div className="faq-list">
        {content.faq.items.map((item, index) => (
          <details className="faq-item" key={item.question} open={index === 0}>
            <summary>
              <span>{item.question}</span>
              <span className="faq-toggle" aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="closing-section">
      <div className="closing-decoration closing-decoration-one" aria-hidden="true">✳</div>
      <div className="closing-decoration closing-decoration-two" aria-hidden="true">✦</div>
      <p className="eyebrow">{content.closing.eyebrow}</p>
      <h2>{content.closing.title}</h2>
      <p className="closing-description">{content.closing.description}</p>
      <a className="button button-light" href="#curation">
        {content.closing.action}
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#top">{content.brand.name}</a>
      <p>{content.footer}</p>
      <a className="back-to-top" href="#top" aria-label={content.brand.name}>↑</a>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Curation />
        <Timing />
        <HowToExplore />
        <FAQ />
        <Closing />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}

export default App
