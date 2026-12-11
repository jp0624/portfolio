import {useState} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight} from 'lucide-react';
import './lab-scene.css';

const layers = [
  {
    name: 'Interface',
    project: 'ShowScenes',
    description: 'A shared watchlist can stay collaborative while each viewer keeps a separate private copy.',
    href: '/projects/showscenes',
  },
  {
    name: 'Systems',
    project: 'Signal Room',
    description: 'Replay an incident to see how a service failure changes the work of the incident commander.',
    href: '/projects/signal-room',
  },
  {
    name: 'Delivery',
    project: 'Postmedia',
    description: 'I helped migrate newspaper sites onto a shared Django platform. The team had to carry advertising requirements and accessibility standards into a common publishing system.',
    href: '/#postmedia-experience',
  },
];

export function TechnicalScene() {
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(-24);
  const [expanded, setExpanded] = useState(true);
  const layer = layers[active];

  return (
    <section className="technical-scene lab-scene relative isolate overflow-hidden" aria-labelledby="lab-heading">
      <div className="section-inner lab-layout">
        <div>
          <h2 id="lab-heading" className="text-4xl leading-tight tracking-tight md:text-6xl">
            Good systems.<br/><em className="font-serif">Better experiences.</em>
          </h2>
          <div className="lab-select" role="group" aria-label="Sculpture layers">
            {layers.map(({name}, index) => (
              <button key={name} type="button" aria-pressed={active === index} onClick={() => {
                setActive(index);
                setExpanded(true);
              }}>{name}</button>
            ))}
          </div>
          <div className="lab-description" aria-live="polite">
            <h3>{layer.project}</h3>
            <p>{layer.description}</p>
            <a href={layer.href}>Explore {layer.project} <ArrowUpRight size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <div>
          <div className="lab-stage" aria-hidden="true">
            <div className="lab-sculpture" style={{transform: `rotateX(58deg) rotateZ(${rotation}deg)`}}>
              {layers.map(({name}, index) => (
                <div key={name} className="lab-plate" data-active={active === index}
                  style={{transform: `translateZ(${(1 - index) * (expanded ? 66 : 13)}px)`}}>
                  <span/><span/><span/><span/>
                </div>
              ))}
            </div>
          </div>
          <div className="lab-controls" role="group" aria-label="Sculpture controls">
            <button type="button" aria-label="Rotate sculpture left" onClick={() => setRotation(value => value - 18)}><ArrowLeft size={17}/></button>
            <button type="button" onClick={() => setExpanded(value => !value)}>
              {expanded ? <ArrowDown size={17}/> : <ArrowUp size={17}/>}
              {expanded ? 'Stack layers' : 'Separate layers'}
            </button>
            <button type="button" aria-label="Rotate sculpture right" onClick={() => setRotation(value => value + 18)}><ArrowRight size={17}/></button>
          </div>
        </div>
      </div>
    </section>
  );
}
