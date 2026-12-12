import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import type {CSSProperties} from 'react';
import {brandStudies, featuredBrandIds, type BrandStudy} from './brand-studies';
import {InspectorIdentityCard} from './InspectorIdentity';
import './brand-studies.css';

function theme(study: BrandStudy) {
  return {'--study-ink': study.ink, '--study-paper': study.paper, '--study-accent': study.accent} as CSSProperties;
}

function Symbol({study}: {study: BrandStudy}) {
  return <svg className="study-symbol" viewBox="0 0 72 72" aria-hidden="true">
    <path d={study.path} fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function Lockup({study}: {study: BrandStudy}) {
  return <div className="study-lockup"><Symbol study={study}/><strong>{study.name}</strong></div>;
}

function Original({study}: {study: BrandStudy}) {
  return <img className={`study-original original-${study.id}`} src={`/design/${study.original}`} alt={`Original ${study.name} artwork`} loading="lazy"/>;
}

function StudyCard({study}: {study: BrandStudy}) {
  const href = '/design/'+study.id;
  return <article className="study-card" style={theme(study)} data-content-name={study.name}>
    <a className="study-card-art" href={href} aria-label={`View ${study.name} identity`}>
      {study.original ? <Original study={study}/> : <Lockup study={study}/>}
      <span className="study-arrow"><ArrowUpRight size={18} aria-hidden="true"/></span>
    </a>
    <p className="eyebrow">{study.type}</p>
    <h3><a href={href}>{study.name} <ArrowUpRight size={16} aria-hidden="true"/></a></h3>
  </article>;
}

export function BrandGallery() {
  const featured = featuredBrandIds.flatMap(id => brandStudies.filter(study => study.id === id));
  return <>
    <div className="design-grid study-grid">
      <InspectorIdentityCard/>
      {featured.map(study=><StudyCard key={study.id} study={study}/>)}
    </div>
    <details className="study-more">
      <summary>More identity studies <span>{brandStudies.length-featured.length}</span></summary>
      <div className="design-grid study-grid">
        {brandStudies.filter(study=>!featuredBrandIds.includes(study.id)).map(study=><StudyCard key={study.id} study={study}/>)}
      </div>
    </details>
  </>;
}

function Sketches({study}: {study: BrandStudy}) {
  return <figure className="study-sketch">
    <svg viewBox="0 0 620 210" role="img" aria-label={`Pencil-style construction sketches of the ${study.name} symbol`}>
      <g stroke="#9b8873" strokeDasharray="4 5" fill="none">
        <path d="M32 87h553 M32 120h553 M78 32v127 M307 28v125 M537 30v126"/>
        <circle cx="79" cy="96" r="54"/><circle cx="307" cy="96" r="56"/><circle cx="537" cy="96" r="51"/>
      </g>
      <g stroke="#50413b" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(23 43) rotate(-8 36 36) scale(1.55)"><path d={study.path}/><path d={study.path} opacity=".32" transform="translate(1 1)"/></g>
        <g transform="translate(247 40) rotate(4 36 36) scale(1.62 1.36)"><path d={study.path}/><path d={study.path} opacity=".35" transform="translate(-1 2)"/></g>
        <g transform="translate(484 43) scale(1.47)"><path d={study.path}/><path d={study.path} opacity=".35" transform="translate(1 -1)"/></g>
      </g>
      <path d="M149 116q22 5 35-4l-8 -5m8 5-7 6 M373 117q25 8 50-4l-9 -3m9 3-8 7 M478 161l110-3" fill="none" stroke="#986757" strokeWidth="1.6" strokeLinecap="round"/>
      <g fill="#52423b" fontSize="16" fontFamily="cursive" fontStyle="italic">
        <text x="34" y="190" transform="rotate(-4 34 190)">rough silhouette</text>
        <text x="254" y="189" transform="rotate(2 254 189)">proportion check</text>
        <text x="491" y="188" transform="rotate(-3 491 188)">small-size read</text>
      </g>
    </svg>
    <figcaption>Pencil-style construction study</figcaption>
  </figure>;
}

function Applications({study}: {study: BrandStudy}) {
  return <div className="study-applications">
    <figure className="study-poster-scene">
      <div className="study-poster"><Lockup study={study}/><Symbol study={study}/><span>{study.name}</span></div>
      <figcaption>Poster mockup</figcaption>
    </figure>
    <figure className="study-sticker-scene">
      <div className="study-sticker"><Symbol study={study}/></div>
      <figcaption>Die-cut sticker mockup</figcaption>
    </figure>
  </div>;
}

export function BrandStudyPage({study}: {study: BrandStudy}) {
  return <main className="inspection-identity study-page" style={theme(study)} data-content-name={study.name}>
    <div className="inspection-frame">
      <nav aria-label="Identity navigation">
        <a href="/#design"><ArrowLeft size={17} aria-hidden="true"/> Beyond the Code</a>
        <a href={study.live}>{study.original ? 'View original' : 'View project'} <ArrowUpRight size={17} aria-hidden="true"/></a>
      </nav>
      <header className="inspection-intro">
        <p className="inspection-kicker">{study.type}</p>
        <h1>{study.name}</h1>
        <p>{study.idea}</p>
        {study.type==='Unofficial portfolio study' && <p className="study-disclaimer">Independent visual concept for the portfolio. The existing company or franchise identity is credited to its owners.</p>}
      </header>
      <div className="study-cover">{study.original ? <Original study={study}/> : <Lockup study={study}/>}</div>
      <section className="inspection-section">
        <header><h2>Sketches and rough proofs</h2><p>Reconstructed concept sketches and layout trials explore the silhouette, spacing, and how the mark reads at a small size.</p></header>
        <Sketches study={study}/>
        <div className="study-proof-grid">
          <figure><Symbol study={study}/><figcaption>Outline proof</figcaption></figure>
          <figure><Lockup study={study}/><figcaption>Reversed lockup proof</figcaption></figure>
          <figure><strong>{study.name}</strong><figcaption>Type-only proof</figcaption></figure>
        </div>
      </section>
      <section className="inspection-section">
        <header><h2>The identity system</h2><p>Three versions for different sizes, with ink, paper, and accent swatches for consistent applications.</p></header>
        <div className="study-proof-grid study-variants">
          <figure><strong>{study.name}</strong><figcaption>Wordmark</figcaption></figure>
          <figure><Lockup study={study}/><figcaption>Full logo</figcaption></figure>
          <figure><div className="study-social"><Symbol study={study}/></div><figcaption>Social media icon</figcaption></figure>
        </div>
        <ul className="study-palette" aria-label="Brand colours">{[['Ink',study.ink],['Paper',study.paper],['Accent',study.accent]].map(([label,value])=>
          <li key={label}><i style={{background:value}} aria-hidden="true"/><span>{label}</span><code>{value.toUpperCase()}</code></li>
        )}</ul>
      </section>
      <section className="inspection-section">
        <header><h2>Brand applications</h2><p>The full lockup goes on a print poster, with the standalone symbol on a small sticker.</p></header>
        <Applications study={study}/>
      </section>
      {study.original && <section className="inspection-section">
        <header><h2>Original artwork</h2><p>The portfolio archive piece that informed this extension.</p></header>
        <div className="study-archive"><Original study={study}/></div>
        {study.alternate && <a href={study.alternate}>View alternate original <ArrowUpRight size={17} aria-hidden="true"/></a>}
      </section>}
      <section className="inspection-final study-final">
        <div><p className="inspection-kicker">Final direction</p><h2>{study.original ? 'Identity extension' : 'Final lockup'}</h2><p>{study.idea}</p></div>
        <Lockup study={study}/>
      </section>
    </div>
  </main>;
}
