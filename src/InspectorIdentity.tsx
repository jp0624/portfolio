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

export function InspectorIdentityCard() {
  return <article className="inspector-identity-card" data-content-name="Site Launch Inspector">
    <a className="inspector-card-art" href="/design/site-launch-inspector" aria-label="View Site Launch Inspector identity">
      <Lockup/><span className="inspector-card-arrow"><ArrowUpRight size={19}/></span>
    </a>
    <p className="eyebrow">Brand identity</p>
    <h3><a href="/design/site-launch-inspector">Site Launch Inspector <ArrowUpRight size={17} aria-hidden="true"/></a></h3>
  </article>;
}

function Sketches() {
  return <svg className="inspection-sketches" viewBox="0 0 720 270" role="img" aria-labelledby="sketch-title">
    <title id="sketch-title">Pencil-style sketches exploring an aperture, report sheets and three comparison bars</title>
    <g fill="none" stroke="#61565d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M61 77l87 -5 6 100 -94 2z M57 80l91 -12 9 104 -99 5z M72 102l25 -1 -1 -21 M141 105l-23 -1 1 -22 M71 147l27 2 -1 17 M141 144l-24 0 1 21 M93 128l27 -1 M107 113l1 29"/>
      <path d="M279 76l77 -6 14 109 -78 6z M291 66l75 4 3 102 -74 1z M302 92l45 1 M302 105l48 2 M305 121l28 1 M307 137l42 -1 M308 154l31 -1 M273 178l8 -1 M365 59l9 8"/>
      <path d="M523 75l98 -2 4 101 -104 3z M526 71l91 7 9 93 -104 1z M541 96l63 -1 0 8 -64 2z M541 121l41 -1 -1 8 -40 -1z M542 147l62 -1 1 8 -63 1z"/>
      <path stroke="#ad7768" strokeWidth="1.4" d="M510 66l-4 115 M634 70l4 113 M509 187l129 -1 M512 191l126 1 M462 128q23 11 43 1l-8 -6m8 6l-8 5"/>
      <path stroke="#a39596" strokeWidth=".8" d="M48 125h119 M109 61v123 M275 125h105 M323 57v139 M513 125h125 M574 64v129" strokeDasharray="4 6"/>
    </g>
    <g fill="#534650" fontSize="16" fontFamily="cursive" fontStyle="italic">
      <text x="52" y="224" transform="rotate(-5 52 224)">aperture / too literal</text>
      <text x="262" y="224" transform="rotate(2 262 224)">stacked proofs</text>
      <text x="516" y="224" transform="rotate(-3 516 224)">one line changes</text>
    </g>
  </svg>;
}

export function InspectorIdentity() {
  return <main className="inspection-identity" id="identity">
    <div className="inspection-frame">
      <nav aria-label="Identity navigation"><a href="/#design"><ArrowLeft size={17} aria-hidden="true"/> Beyond the Code</a><a href="https://site-launch-inspector.vercel.app/">Live site <ArrowUpRight size={17} aria-hidden="true"/></a></nav>
      <header className="inspection-intro">
        <p className="inspection-kicker">Identity study · Developer tools</p>
        <h1>Site Launch Inspector</h1>
        <p>Three lines, one changed. The mark comes from the app’s core job: compare two versions of a page and make the difference easy to spot.</p>
      </header>
      <div className="inspection-hero"><Lockup/></div>
      <section className="inspection-section" aria-labelledby="inspection-process">
        <header><h2 id="inspection-process">Sketches and rough proofs</h2><p>Reconstructed explorations showing how the mark reads as an aperture, a stack of reports, and finally a comparison.</p></header>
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
  </main>;
}
