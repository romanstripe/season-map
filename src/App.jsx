import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function Icon({ children, className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

function ArrowIcon({ direction = 'diagonal' }) {
  return (
    <Icon className={`arrow-icon arrow-icon-${direction}`}>
      {direction === 'up'
        ? <path d="M12 19V5m0 0L6 11m6-6 6 6" />
        : <path d="M7 17 17 7M7 7h10v10" />}
    </Icon>
  )
}

function FlowerIcon({ className = '' }) {
  return (
    <Icon className={className}>
      <path d="M12 2.5 14.7 9.3 21.5 12l-6.8 2.7L12 21.5l-2.7-6.8L2.5 12l6.8-2.7L12 2.5Z" />
      <circle cx="12" cy="12" r="2" />
    </Icon>
  )
}

function CurationIcon({ name }) {
  if (name === 'festival') {
    return (
      <Icon className="card-icon-svg">
        <path d="M12 2v3m-4 1h8l1 11H7L8 6Zm-1 4h10m-9 4h8m-5 5v4m-3 0h6" />
      </Icon>
    )
  }

  if (name === 'food') {
    return (
      <Icon className="card-icon-svg">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 5V3m0 10 5.7-5.7M12 13 6.3 7.3M12 13v8m0-16c1-2 3-3 5-2" />
      </Icon>
    )
  }

  return (
    <Icon className="card-icon-svg">
      <circle cx="17.5" cy="6.5" r="2.5" />
      <path d="m3 20 6.5-8 4 4 3-3 4.5 7H3Z" />
    </Icon>
  )
}

function ExploreIcon({ name }) {
  if (name === 'filter') {
    return (
      <Icon className="explore-icon-svg">
        <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />
      </Icon>
    )
  }

  if (name === 'flip') {
    return (
      <Icon className="explore-icon-svg">
        <rect x="4" y="5" width="12" height="15" rx="1.5" />
        <path d="M8 3h11a2 2 0 0 1 2 2v12m-9-8h1m-1 4h4m-4 4h4" />
      </Icon>
    )
  }

  return (
    <Icon className="explore-icon-svg">
      <path d="M15 4h5v5M4 20 20 4M20 15v5h-5M14 14l6 6M4 4l5 5" />
    </Icon>
  )
}

function CalendarIcon() {
  return (
    <Icon className="timeline-icon">
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M8 3v4m8-4v4M4 10h16m-12 4h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </Icon>
  )
}

function ClockIcon() {
  return (
    <Icon className="timeline-icon">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icon>
  )
}

function SectionHeading({ title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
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
        <ArrowIcon />
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <h1>{content.hero.title}</h1>
        <p className="hero-description">{content.hero.description}</p>
        <a className="button button-primary" href="#waitlist">
          {content.hero.action}
          <ArrowIcon />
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
          <span className="art-card-symbol"><FlowerIcon /></span>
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
        title={content.curation.title}
        description={content.curation.description}
        centered
      />
      <div className="curation-grid">
        {content.curation.items.map((item, index) => (
          <article className={`curation-card curation-card-${index + 1}`} key={item.category}>
            <div className="card-topline">
              <span className="card-index">0{index + 1}</span>
              <span className="card-icon"><CurationIcon name={item.icon} /></span>
            </div>
            <div>
              <h3>{item.category}</h3>
              <p>{item.description}</p>
            </div>
            <span className="card-arrow"><ArrowIcon /></span>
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
            <span className="timeline-marker timeline-marker-start"><CalendarIcon /></span>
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
            <span className="timeline-marker timeline-marker-end"><ClockIcon /></span>
            <div className="timeline-copy">
              <span>{content.timing.labels[1]}</span>
              <strong>{content.timing.endLabel}</strong>
            </div>
            <span className="timeline-tag timeline-tag-end">{content.timing.endStatus}</span>
          </div>
        </div>
        <div className="season-window-footer">
          <ArrowIcon />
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
        title={content.howTo.title}
        description={content.howTo.description}
        centered
      />
      <div className="explore-grid">
        {content.howTo.items.map((item) => (
          <article className="explore-card" key={item.number}>
            <div className="explore-card-top">
              <ExploreIcon name={item.icon} />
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
        <SectionHeading title={content.faq.title} />
        <FlowerIcon className="faq-sparkle" />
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
      <div className="closing-decoration closing-decoration-one"><FlowerIcon /></div>
      <div className="closing-decoration closing-decoration-two"><FlowerIcon /></div>
      <h2>{content.closing.title}</h2>
      <p className="closing-description">{content.closing.description}</p>
      <a className="button button-light" href="#curation">
        {content.closing.action}
        <ArrowIcon />
      </a>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#top">{content.brand.name}</a>
      <p>{content.footer}</p>
      <a className="back-to-top" href="#top" aria-label={content.brand.name}>
        <ArrowIcon direction="up" />
      </a>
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
