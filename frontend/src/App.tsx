import './App.css'

const algorithms = [
  {
    name: 'Bubble sort',
    description: 'A simple comparison sort that repeatedly moves larger values toward the end.',
    endpoint: 'POST /api/sorting/bubble-sort',
    number: '01',
  },
  {
    name: 'Insertion sort',
    description: 'Builds a sorted sequence one value at a time by inserting each value in place.',
    endpoint: 'POST /api/sorting/insertion-sort',
    number: '02',
  },
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function SortingPreview() {
  const bars = [38, 64, 46, 82, 57, 96, 71, 48, 76, 60]

  return (
    <div className="visual-card" aria-label="Illustration of sorting values step by step">
      <div className="visual-card-glow" />
      <div className="visual-topbar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="preview-label">SORTING PLAYGROUND</span>
        <span className="live-indicator"><i /> PREVIEW</span>
      </div>
      <div className="visual-content">
        <div className="visual-heading">
          <div>
            <span className="eyebrow">BUBBLE SORT</span>
            <p>Watch the order take shape.</p>
          </div>
          <span className="step-count">STEP <b>04</b><span> / 12</span></span>
        </div>
        <div className="bars" aria-hidden="true">
          {bars.map((height, index) => (
            <div className={`bar${index === 3 || index === 4 ? ' bar-active' : ''}${index < 3 ? ' bar-sorted' : ''}`} key={`${height}-${index}`}>
              <span style={{ height: `${height}%` }} />
              <small>{[3, 5, 4, 8, 6, 9, 7, 2, 8, 6][index]}</small>
            </div>
          ))}
        </div>
        <div className="visual-footer">
          <span><i className="legend-dot legend-compare" /> Comparing</span>
          <span><i className="legend-dot legend-sorted" /> Sorted</span>
          <span className="play-control" aria-hidden="true"><span /></span>
          <span className="play-caption">Step through</span>
        </div>
      </div>
      <div className="floating-note">
        <span className="note-icon">↔</span>
        <span><b>Compare</b><small>Swap if out of order</small></span>
      </div>
    </div>
  )
}

function Navigation({ current }: { current: 'home' | 'algorithms' }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Algoform home">
        <BrandMark />
        <span>algoform</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a className={current === 'home' ? 'nav-link active' : 'nav-link'} href="/">Home</a>
        <a className={current === 'algorithms' ? 'nav-link active' : 'nav-link'} href="/algorithms">Algorithms</a>
      </nav>
      <a className="header-cta" href="/algorithms">Explore algorithms <span aria-hidden="true">↗</span></a>
    </header>
  )
}

function HomePage() {
  return (
    <>
      <Navigation current="home" />
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="availability"><span /> A clearer way to understand algorithms</div>
            <h1>See how the<br />logic <span>comes to life.</span></h1>
            <p className="hero-description">
              Explore programming algorithms and follow each step as it happens.
              Make the ideas behind the code easier to see.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/algorithms">Explore algorithms <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note">
              <span className="note-rule" />
              <span>A focused space for curious minds<br />and hands-on learning.</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <SortingPreview />
            <div className="visual-index"><span>FIG. 01</span><span>ORDER, IN MOTION</span></div>
          </div>
          <div className="hero-side-label" aria-hidden="true">UNDERSTAND THE PROCESS — NOT JUST THE RESULT</div>
        </section>

        <section className="intro-strip page-width" id="how-it-works">
          <span className="section-index">01 / THE IDEA</span>
          <p>Algorithms can feel abstract.<br /><span>Seeing each step makes them click.</span></p>
          <span className="intro-detail">A visual playground is in the works.<br />Start with the algorithms in our catalogue.</span>
        </section>

        <section className="catalogue-section page-width">
          <div className="catalogue-heading">
            <div>
              <span className="section-index">02 / GETTING STARTED</span>
              <h2>A small start.<br /><span>Big ideas ahead.</span></h2>
            </div>
            <a className="text-link catalogue-link" href="/algorithms">View algorithm catalogue <span aria-hidden="true">↗</span></a>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-number">01</span>
              <div className="feature-icon icon-brackets" aria-hidden="true"><span>&lt; / &gt;</span></div>
              <h3>Built around the basics</h3>
              <p>Begin with sorting algorithms and grow your intuition one concept at a time.</p>
              <a href="/algorithms">See what’s in the catalogue <span aria-hidden="true">→</span></a>
            </article>
            <article className="feature-card">
              <span className="feature-number">02</span>
              <div className="feature-icon icon-steps" aria-hidden="true"><i /><i /><i /><i /></div>
              <h3>Follow the process</h3>
              <p>We’re building a step-by-step visual experience to bring each operation into focus.</p>
              <span className="coming-soon">VISUALISER IN PROGRESS</span>
            </article>
            <article className="feature-card feature-card-accent">
              <span className="feature-number">03</span>
              <div className="feature-icon icon-spark" aria-hidden="true">✳</div>
              <h3>Made for curiosity</h3>
              <p>A calm, hands-on place to explore how code transforms a problem into a solution.</p>
              <a href="/algorithms">Take a first look <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="/"><BrandMark /><span>algoform</span></a>
        <span>Understand the steps. See the bigger picture.</span>
        <a href="/algorithms">Algorithms <span aria-hidden="true">↗</span></a>
      </footer>
    </>
  )
}

function AlgorithmsPage() {
  return (
    <>
      <Navigation current="algorithms" />
      <main className="algorithms-page page-width">
        <div className="breadcrumbs"><a href="/">Home</a><span>/</span><span>Algorithms</span></div>
        <section className="catalogue-hero">
          <span className="section-index">THE CATALOGUE / 01</span>
          <h1>Algorithms, <span>in progress.</span></h1>
          <p>Here’s what the project is starting with. The interactive visualiser and API connection are not available yet.</p>
        </section>
        <div className="catalogue-status"><span /> TWO SORTING ALGORITHMS SUPPORTED BY THE API</div>
        <section className="algorithm-list" aria-label="Algorithms supported by the backend">
          {algorithms.map((algorithm) => (
            <article className="algorithm-card" key={algorithm.name}>
              <span className="algorithm-number">{algorithm.number}</span>
              <div className="algorithm-info">
                <h2>{algorithm.name}</h2>
                <p>{algorithm.description}</p>
              </div>
              <div className="algorithm-endpoint"><span>BACKEND ENDPOINT</span><code>{algorithm.endpoint}</code></div>
              <span className="not-interactive">VISUALISER COMING SOON</span>
            </article>
          ))}
        </section>
        <a className="back-link" href="/">← Back to home</a>
      </main>
      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="/"><BrandMark /><span>algoform</span></a>
        <span>Understand the steps. See the bigger picture.</span>
        <a href="/algorithms">Algorithms <span aria-hidden="true">↗</span></a>
      </footer>
    </>
  )
}

function App() {
  return window.location.pathname.replace(/\/+$/, '') === '/algorithms'
    ? <AlgorithmsPage />
    : <HomePage />
}

export default App
