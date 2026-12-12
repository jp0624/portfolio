import type {MouseEventHandler} from 'react';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import './inspector-identity.css';

const colors = [
  ['Plum ink', '#33203E'],
  ['Lavender paper', '#F2EDF6'],
  ['Vermilion', '#A52F23'],
  ['Proof coral', '#FF9A7E'],
];

function Mark({className = ''}: {className?: string}) {
  return <span className={`inspection-mark ${className}`} aria-hidden="true"><i/><i/><i/></span>;
}

function Lockup() {
  return <div className="inspection-lockup"><Mark/><span>Site Launch<br/>Inspector</span></div>;
}

export function InspectorIdentityCard({onOpen}: {onOpen?: MouseEventHandler<HTMLAnchorElement>}) {
  return <article className="inspector-identity-card" data-content-name="Site Launch Inspector">
    <a className="inspector-card-art" href="/design/site-launch-inspector" onClick={onOpen} aria-haspopup={onOpen ? "dialog" : undefined} aria-label="View Site Launch Inspector identity">
      <Lockup/><span className="inspector-card-arrow"><ArrowUpRight size={19}/></span>
    </a>
    <p className="eyebrow">Brand identity</p>
    <h3><a href="/design/site-launch-inspector" onClick={onOpen} aria-haspopup={onOpen ? "dialog" : undefined}>Site Launch Inspector <ArrowUpRight size={17} aria-hidden="true"/></a></h3>
  </article>;
}

function Sketches() {
  return <svg className="inspection-sketches" viewBox="0 0 720 270" role="img" aria-labelledby="sketch-title">
    <title id="sketch-title">Three pencil-style construction studies of the live comparison-bar logo</title>
    <defs>
      <g id="comparison-trace" fill="none" stroke="#61565d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4l90-2 3 92-96 2z M1 6l92-5 4 94-97 3z M18 27l60-1v7l-60 1z M18 45l40-1v7l-40 1z M18 63l60-1v7l-60 1z"/>
        <path d="M12 30h72 M12 49h72 M12 67h72" strokeDasharray="3 4" strokeWidth=".65" opacity=".6"/>
      </g>
    </defs>
    <use href="#comparison-trace" transform="translate(64 74) rotate(-6 48 48) scale(1.05)"/>
    <use href="#comparison-trace" transform="translate(294 72) rotate(3 48 48) scale(1.04)"/>
    <use href="#comparison-trace" transform="translate(546 87) scale(.78)"/>
    <path d="M282 64h125 M286 178h115 M452 124q25 12 54 2l-8-5m8 5l-9 6" fill="none" stroke="#ad7768" strokeWidth="1.4" strokeLinecap="round"/>
    <g fill="#534650" fontSize="16" fontFamily="cursive" fontStyle="italic">
      <text x="55" y="224" transform="rotate(-5 55 224)">comparison bars</text>
      <text x="277" y="224" transform="rotate(2 277 224)">one shortened line</text>
      <text x="527" y="224" transform="rotate(-3 527 224)">small-size proof</text>
    </g>
  </svg>;
}

export function InspectorIdentity({inDialog = false}: {inDialog?: boolean}) {
  const Wrapper = inDialog ? 'div' : 'main';
  return <Wrapper className="inspection-identity" id="identity">
    <div className="inspection-frame">
      {!inDialog && <nav aria-label="Identity navigation"><a href="/#design"><ArrowLeft size={17} aria-hidden="true"/> Beyond the Code</a><a href="https://site-launch-inspector.vercel.app/">Live site <ArrowUpRight size={17} aria-hidden="true"/></a></nav>}
      <header className="inspection-intro">
        <p className="inspection-kicker">Identity study · Developer tools</p>
        {inDialog ? <h2 id="brand-dialog-title" className="study-title">Site Launch Inspector</h2> : <h1>Site Launch Inspector</h1>}
        <p>Three lines, one changed. The mark comes from the app’s core job: compare two versions of a page and make the difference easy to spot.</p>
      </header>
      <div className="inspection-hero"><Lockup/></div>
      <section className="inspection-section" aria-labelledby="inspection-process">
        <header><h2 id="inspection-process">Sketches and rough proofs</h2><p>Construction sketches trace the live three-bar mark through alignment, spacing, and small-format trials.</p></header>
        <div className="inspection-paper"><Sketches/></div>
        <div className="inspection-proof-grid">
          <figure className="inspection-proof proof-narrow"><Mark/><figcaption>Compact symbol proof</figcaption></figure>
          <figure className="inspection-proof proof-inverse"><Lockup/><figcaption>Reversed layout proof</figcaption></figure>
          <figure className="inspection-proof proof-type"><strong>Site Launch<br/>Inspector</strong><figcaption>Type-only layout proof</figcaption></figure>
        </div>
      </section>
      <section className="inspection-section" aria-labelledby="inspection-system">
        <header><h2 id="inspection-system">The identity system</h2><p>Plum gives the interface structure, lavender opens up the reading space, and coral calls attention to the changed line.</p></header>
        <div className="inspection-specs">
          <figure><strong className="inspection-wordmark">Site Launch<br/>Inspector</strong><figcaption>Wordmark</figcaption></figure>
          <figure><Lockup/><figcaption>Full logo</figcaption></figure>
          <figure><Mark className="inspection-social"/><figcaption>Social media icon</figcaption></figure>
        </div>
        <ul className="inspection-palette" aria-label="Brand colours">{colors.map(([name, value]) => <li key={value}><i style={{backgroundColor:value}} aria-hidden="true"/><span>{name}</span><code>{value}</code></li>)}</ul>
      </section>
      <section className="inspection-section" aria-labelledby="inspection-print">
        <header><h2 id="inspection-print">Brand in print</h2><p>An imagined studio poster pairs the lockup with a release report. One highlighted line carries the same visual cue from the app to print.</p></header>
        <figure className="inspection-poster-scene">
          <div className="inspection-poster">
            <Lockup/>
            <strong>See what<br/>changes<br/><em>at launch.</em></strong>
            <div className="inspection-poster-rule"><span>STAGING</span><span>PRODUCTION</span></div>
          </div>
          <figcaption>Studio poster mockup</figcaption>
        </figure>
      </section>
      <section className="inspection-final" aria-labelledby="inspection-final">
        <div><p className="inspection-kicker">Final direction</p><h2 id="inspection-final">The comparison mark</h2><p>The finished lockup keeps the three-bar mark used in the live navigation and the stacked name beside it.</p><a href="https://site-launch-inspector.vercel.app/">Visit Site Launch Inspector <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        <Lockup/>
      </section>
    </div>
  </Wrapper>;
}
