import {ArrowLeft, ArrowUpRight, Clapperboard, X} from 'lucide-react';
import {useEffect, useRef, useState, type CSSProperties, type MouseEvent} from 'react';
import {brandStudies, featuredBrandIds, type BrandStudy} from './brand-studies';
import {InspectorIdentity, InspectorIdentityCard} from './InspectorIdentity';
import './brand-studies.css';

function theme(study: BrandStudy) {
  return {'--study-ink': study.ink, '--study-paper': study.paper, '--study-accent': study.accent} as CSSProperties;
}

function SiteLockup({study, variant = 'full'}: {
  study: BrandStudy;
  variant?: 'full' | 'wordmark' | 'icon';
}) {
  const scenes = study.siteLockup === 'showscenes';
  return <span className={`site-lockup site-lockup-${scenes ? 'scenes' : 'fulltime'}`} role="img" aria-label={`${study.name} ${variant === 'icon' ? 'symbol' : 'wordmark'}`}>
    {variant !== 'wordmark' && (scenes
      ? <Clapperboard aria-hidden="true"/>
      : <span className="fulltime-mark" aria-hidden="true">F<span>↗</span></span>)}
    {variant !== 'icon' && (scenes
      ? <span className="site-lockup-name" aria-hidden="true">SHOW<span>SCENES</span><i>.</i></span>
      : <span className="site-lockup-name" aria-hidden="true">FULLTIME<span>MAGAZINE</span></span>)}
  </span>;
}

function Mark({study}: {study: BrandStudy}) {
  if (study.siteLockup) return <SiteLockup study={study} variant="icon"/>;
  const asset = study.publishedMark?.url ?? (study.archivedMark ? '/design/'+study.archivedMark : undefined);
  if (!asset) return <strong className="study-mark-type">{study.name}</strong>;
  return <img className="study-published-mark" src={asset}
    alt={study.publishedMark?.kind==='icon' ? `${study.name} site icon` : `${study.name} logo`}
    loading="lazy" referrerPolicy="no-referrer"/>;
}

function Lockup({study}: {study: BrandStudy}) {
  if (study.siteLockup) return <SiteLockup study={study}/>;
  if (study.publishedMark?.kind==='logo' || study.archivedMark) return <Mark study={study}/>;
  return <div className="study-lockup">
    {(study.publishedMark || study.archivedMark) && <Mark study={study}/>}
    <strong>{study.name}</strong>
  </div>;
}

function Original({study}: {study: BrandStudy}) {
  return <img className={`study-original original-${study.id}`} src={`/design/${study.original}`} alt={`Original ${study.name} artwork`} loading="lazy"/>;
}

function SiteReference({study}: {study: BrandStudy}) {
  return <img className="study-site-reference" src={`/${study.image}`} alt={`${study.name} portfolio reference`} loading="lazy"/>;
}

function PublishedArt({study}: {study: BrandStudy}) {
  if (study.siteLockup) return <SiteLockup study={study}/>;
  if (study.original) return <Original study={study}/>;
  if (study.publishedMark) return <Mark study={study}/>;
  return <SiteReference study={study}/>;
}

type OpenStudy = (event: MouseEvent<HTMLAnchorElement>) => void;

function StudyCard({study, onOpen}: {study: BrandStudy; onOpen: OpenStudy}) {
  const href = '/design/'+study.id;
  return <article className="study-card" style={theme(study)} data-content-name={study.name}>
    <a className="study-card-art" data-brand={study.id} href={href} aria-haspopup="dialog" onClick={onOpen} aria-label={`View ${study.name} identity`}>
      <span className="study-card-artwork"><PublishedArt study={study}/></span>
      <span className="study-arrow"><ArrowUpRight size={18} aria-hidden="true"/></span>
    </a>
    <p className="eyebrow">{study.type}</p>
    <h3><a href={href} aria-haspopup="dialog" onClick={onOpen}>{study.name} <ArrowUpRight size={16} aria-hidden="true"/></a></h3>
  </article>;
}

export function BrandGallery() {
  const [selected, setSelected] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const featured = featuredBrandIds.flatMap(id => brandStudies.filter(study => study.id === id));
  const study = brandStudies.find(item=>item.id===selected);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (selected && !element.open) {
      element.showModal();
      element.scrollTop = 0;
    } else if (!selected && element.open) {
      element.close();
    }
  }, [selected]);

  const open: OpenStudy = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        typeof dialog.current?.showModal !== 'function') return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setSelected(event.currentTarget.pathname.split('/').at(-1) ?? null);
  };

  function restoreFocus() {
    setSelected(null);
    opener.current?.focus({preventScroll:true});
  }

  return <>
    <div className="design-grid study-grid">
      <InspectorIdentityCard onOpen={open}/>
      {featured.map(item=><StudyCard key={item.id} study={item} onOpen={open}/>)}
    </div>
    <details className="study-more">
      <summary>More identity studies <span>{brandStudies.length-featured.length}</span></summary>
      <div className="design-grid study-grid">
        {brandStudies.filter(item=>!featuredBrandIds.includes(item.id)).map(item=><StudyCard key={item.id} study={item} onOpen={open}/>)}
      </div>
    </details>
    <dialog className="study-dialog" ref={dialog} aria-labelledby="brand-dialog-title"
      onClose={restoreFocus} onClick={event=>{if(event.target===event.currentTarget) dialog.current?.close()}}>
      {selected && <>
        <div className="study-dialog-bar">
          <a href={`/design/${selected}`}>Open full page <ArrowUpRight size={15} aria-hidden="true"/></a>
          <button type="button" autoFocus aria-label="Close identity details" onClick={()=>dialog.current?.close()}>
            <X size={22} aria-hidden="true"/>
          </button>
        </div>
        {study ? <BrandStudyPage study={study} inDialog/> : <InspectorIdentity inDialog/>}
      </>}
    </dialog>
  </>;
}

function Sketches({study}: {study: BrandStudy}) {
  const steps = ['Silhouette', 'Spacing and alignment', 'Small-scale read'];
  return <div className="study-sketches">
    {steps.map((step, index)=><figure className="study-sketch" key={step}>
      <div className={`study-sketch-field study-sketch-${index+1}`}>
        <PublishedArt study={study}/>
      </div>
      <figcaption>{step}</figcaption>
    </figure>)}
  </div>;
}

function Applications({study}: {study: BrandStudy}) {
  return <div className="study-applications">
    <figure className="study-poster-scene">
      <div className="study-poster"><Lockup study={study}/><PublishedArt study={study}/><span>{study.name}</span></div>
      <figcaption>Poster mockup</figcaption>
    </figure>
    <figure className="study-sticker-scene">
      <div className="study-sticker">{study.siteLockup ? <Mark study={study}/> : <PublishedArt study={study}/>}</div>
      <figcaption>Die-cut sticker mockup</figcaption>
    </figure>
  </div>;
}

export function BrandStudyPage({study, inDialog = false}: {study: BrandStudy; inDialog?: boolean}) {
  const Wrapper = inDialog ? 'div' : 'main';
  return <Wrapper className="inspection-identity study-page" style={theme(study)} data-content-name={study.name}>
    <div className="inspection-frame">
      {!inDialog && <nav aria-label="Identity navigation">
        <a href="/#design"><ArrowLeft size={17} aria-hidden="true"/> Beyond the Code</a>
        <a href={study.live}>{study.original ? 'View original' : 'View project'} <ArrowUpRight size={17} aria-hidden="true"/></a>
      </nav>}
      <header className="inspection-intro">
        <p className="inspection-kicker">{study.type}</p>
        {inDialog ? <h2 id="brand-dialog-title" className="study-title">{study.name}</h2> : <h1 className="study-title">{study.name}</h1>}
        <p>{study.description}</p>
        {study.type==='Unofficial portfolio study' && <p className="study-disclaimer">Independent visual concept for the portfolio. The existing company or franchise identity is credited to its owners.</p>}
      </header>
      <div className="study-cover" data-brand={study.id}><PublishedArt study={study}/></div>
      <section className="inspection-section">
        <header><h2>Sketches and rough proofs</h2><p>Tracing studies from the existing artwork explore its silhouette, alignment, and legibility at smaller sizes.</p></header>
        <Sketches study={study}/>
        <div className="study-proof-grid">
          <figure><PublishedArt study={study}/><figcaption>Artwork scale proof</figcaption></figure>
          <figure><Lockup study={study}/><figcaption>Dark surface proof</figcaption></figure>
          <figure>{study.siteLockup ? <SiteLockup study={study} variant="wordmark"/> : <strong>{study.name}</strong>}<figcaption>Type-only proof</figcaption></figure>
        </div>
      </section>
      <section className="inspection-section">
        <header><h2>The identity system</h2><p>The original artwork anchors the system. The name, small-format application, and colour swatches show how it can carry across formats.</p></header>
        <div className="study-proof-grid study-variants">
          <figure>{study.siteLockup ? <SiteLockup study={study} variant="wordmark"/> : <strong>{study.name}</strong>}<figcaption>Wordmark</figcaption></figure>
          <figure><Lockup study={study}/><figcaption>{study.siteLockup || study.publishedMark?.kind==='logo' ? 'Live logo' : study.archivedMark ? 'Original logo' : 'Name layout proof'}</figcaption></figure>
          <figure><div className="study-social">{study.siteLockup ? <Mark study={study}/> : <PublishedArt study={study}/>}</div><figcaption>{study.siteLockup || study.publishedMark || study.archivedMark ? 'Icon application' : 'Social artwork crop'}</figcaption></figure>
        </div>
        <ul className="study-palette" aria-label="Brand colours">{[['Ink',study.ink],['Paper',study.paper],['Accent',study.accent]].map(([label,value])=>
          <li key={label}><i style={{background:value}} aria-hidden="true"/><span>{label}</span><code>{value.toUpperCase()}</code></li>
        )}</ul>
      </section>
      <section className="inspection-section">
        <header><h2>Brand applications</h2><p>A print poster and sticker use the same artwork shown in the proofs, with colour and scale adapted to the format.</p></header>
        <Applications study={study}/>
      </section>
      {study.original && <section className="inspection-section">
        <header><h2>Original artwork</h2><p>The supplied portfolio artwork, shown in its original colours.</p></header>
        <div className="study-archive" data-brand={study.id}><Original study={study}/></div>
        {study.alternate && <a href={study.alternate}>View alternate original <ArrowUpRight size={17} aria-hidden="true"/></a>}
      </section>}
      <section className="inspection-final study-final">
        <div><p className="inspection-kicker">Final direction</p><h2>{study.original ? 'Original artwork' : study.siteLockup || study.publishedMark ? 'Published mark' : 'Site reference'}</h2><p>{study.original ? 'The supplied artwork as it appears in the portfolio archive.' : study.siteLockup || study.publishedMark ? 'The artwork used by the published site.' : 'The portfolio screenshot or cover is the visual reference for this study.'}</p></div>
        <PublishedArt study={study}/>
      </section>
    </div>
  </Wrapper>;
}
