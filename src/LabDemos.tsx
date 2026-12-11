import {useState} from 'react';

function ScoringDemo() {
  const [pointsPerCatch, setPointsPerCatch] = useState(0.5);
  return <>
    <p>Same receiver, same game: 7 catches, 84 receiving yards and 1 touchdown.</p>
    <div className="lab-select" role="group" aria-label="Points per reception">
      {[0, 0.5, 1].map(value => (
        <button type="button" key={value} aria-pressed={pointsPerCatch === value}
          onClick={() => setPointsPerCatch(value)}>{value === 0 ? 'Standard' : value === 0.5 ? 'Half PPR' : 'Full PPR'}</button>
      ))}
    </div>
    <output>{(8.4 + 6 + 7 * pointsPerCatch).toFixed(1)} fantasy points</output>
    <p>8.4 from yards + 6 from the touchdown + {7 * pointsPerCatch} from catches.</p>
  </>;
}

const incidentSteps = [
  {name: 'Healthy', states: ['Operational', 'Operational', 'Operational'], description: 'The checkout API can reach inventory, and the storefront accepts orders.'},
  {name: 'Inventory fails', states: ['Checkout paused', 'Rejecting orders', 'Offline'], description: 'The storefront pauses checkout because the API can’t confirm stock.'},
  {name: 'Verify recovery', states: ['Checkout restored', 'Operational', 'Operational'], description: 'Restore inventory and confirm a test checkout before reopening orders.'},
];

function IncidentDemo() {
  const [step, setStep] = useState(0);
  const incident = incidentSteps[step];
  return <>
    <p>Replay a simulated checkout incident.</p>
    <div className="lab-select" role="group" aria-label="Incident stage">
      {incidentSteps.map(({name}, index) => (
        <button key={name} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>{name}</button>
      ))}
    </div>
    <div aria-live="polite">
      <dl className="lab-services">
        {['Storefront', 'Checkout API', 'Inventory'].map((name, index) => (
          <div key={name}><dt>{name}</dt><dd data-affected={step === 1}>{incident.states[index]}</dd></div>
        ))}
      </dl>
      <p>{incident.description}</p>
    </div>
  </>;
}

const scanSize = 300;

function LidarDemo() {
  const [progress, setProgress] = useState(50);
  const scanX = progress * scanSize / 100;
  const vehicles = [
    {x: 22 + progress * 1.6, y: 110, w: 39, h: 16},
    {x: 154, y: 9 + progress * 1.39, w: 16, h: 36},
  ];
  const points = vehicles.flatMap(({x, y, w, h}) =>
    Array.from({length: 24}, (_, index) => {
      const offset = (index % 6) / 5;
      const side = Math.floor(index / 6);
      return [
        x + [w * offset, w, w * offset, 0][side],
        y + [0, h * offset, h, h * offset][side],
      ];
    }),
  );
  const returns = points.filter(([x]) => x <= scanX);
  return <>
    <p>Move through the simulation. The scan plane reveals synthetic returns from the edges of passing vehicles.</p>
    <svg className="lab-scan" viewBox="0 0 300 200" aria-hidden="true">
      <path d="M0 100H300M150 0V200" stroke="#293c57" strokeWidth="58"/>
      <path d="M0 100H300M150 0V200" stroke="#98aac4" strokeDasharray="6 6" opacity=".5"/>
      {vehicles.map(({x, y, w, h}, index) => (
        <rect key={index} x={x} y={y} width={w} height={h} rx="3" fill="#253651" stroke="#7186a4"/>
      ))}
      <rect width={scanX} height="200" fill="#63baff" opacity=".08"/>
      <path d={`M${scanX} 0V200`} stroke="#78cfff" strokeWidth="2"/>
      {returns.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="1.8" fill="#a8f2ff"/>)}
    </svg>
    <label className="lab-range">
      Scan progress
      <input type="range" min="0" max="100" value={progress}
        aria-valuetext={`${progress} percent, ${returns.length} returns`}
        onChange={event => setProgress(Number(event.target.value))}/>
    </label>
    <output>{returns.length} synthetic returns</output>
  </>;
}

const demos = {
  'draft-buzzer': ScoringDemo,
  'signal-room': IncidentDemo,
  'lidar-point-cloud-viewer': LidarDemo,
};

export function hasLabDemo(project: string): project is keyof typeof demos {
  return Object.hasOwn(demos, project);
}

export function LabDemo({project}: {project: keyof typeof demos}) {
  const Demo = demos[project];
  return <section className="lab-demo" aria-label="Project demo"><Demo/></section>;
}
