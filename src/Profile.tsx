import {ArrowDown, ArrowUpRight, Github, MapPin, Linkedin, Mail} from 'lucide-react';
import {Reveal} from './Motion';
export const roles=[
 {company:'eVivids',role:'Senior Software Engineering Manager',dates:'Jan 2019 — Present',body:'Lead developers, architects and designers from technical discovery through POC, MVP and production. Own architecture, estimates, delivery planning and stakeholder communication.',stack:'React · Next.js · Angular · Vue · Django · AWS'},
 {company:'Corel',role:'Web Development Manager',dates:'Jan 2026 — Jun 2026',body:'Managed the Parallax platform migration and key pricing features with a distributed development team. Coordinated Scrum, technical planning and Drupal/Django integrations.',stack:'Drupal · Django · Vue · TypeScript · SQL'},
 {company:'Klick Inc.',role:'Technical Director',dates:'Jan 2022 — Dec 2023',body:'Directed pharmaceutical marketing websites and applications for AbbVie’s Rinvoq and Skyrizi brands. Guided AEM standards, custom development, migration work and Veeva presentations.',stack:'AEM · Veeva · React · TypeScript'},
 {company:'Postmedia',role:'Senior Software Engineer / Basecamp Team Lead',dates:'Sep 2019 — Jan 2022',body:'Helped modernize newspaper websites onto a Django content platform. Contributed to advertising placement and management tools, TypeScript code standards and WCAG accessibility.',stack:'React · Django · Python · Jest · Docker · Kubernetes'},
 {company:'Alert Driving',role:'Senior Full-Stack Software Engineer / Team Lead',dates:'Dec 2016 — Aug 2019',body:'Led the design and development of Lesson Factory, a custom lesson management system for content creation, deployment and delivery. Worked across interfaces, APIs, data and AWS security.',stack:'Angular · Node.js · Express · MySQL · MongoDB'},
 {company:'Sinking Ship Entertainment',role:'Senior Front-End Software Engineer / Team Lead',dates:'May 2014 — Dec 2016',body:'Led and built interactive websites and mobile experiences for children’s entertainment. Collaborated across creative and technical teams on work associated with multiple Daytime Emmy nominations.',stack:'JavaScript · TypeScript · HTML5 · PixiJS · SCSS'},
 {company:'One Advertising',role:'Engineering Manager — Interface & Production',dates:'Dec 2010 — May 2014',body:'Managed frontend and interactive production teams, scoped work, prepared estimates and coordinated delivery against client deadlines and budgets.',stack:'Sitecore · SharePoint · WordPress · Drupal · PHP'}
];
const skills=[{title:'Interfaces & experiences',items:['React / React Native','Next.js / Angular / Vue','TypeScript / JavaScript','Tailwind CSS / SCSS','PixiJS / Google Maps API','Accessibility / WCAG']},{title:'Platforms & systems',items:['Node.js / Express / NestJS','Python / Django / PHP','REST APIs / Integrations','MySQL / PostgreSQL / MS SQL','MongoDB / Firebase / DynamoDB','Drupal / AEM / Sitecore']},{title:'Leadership & delivery',items:['Architecture & system design','Technical discovery & estimates','Mentorship & code reviews','Roadmaps & resource planning','AWS / GCP / Azure','Docker / Kubernetes / CI/CD']}];
export function Hero({onContact}: {onContact: () => void}) {
 return (
  <section data-parallax="120" className="new-hero cinema-hero section-art" aria-labelledby="hero-name">
   <div className="section-inner">
    <div className="hero-layout">
     <div className="cinema-copy">
      <p className="eyebrow hero-role">Software Engineering Manager / Technical Lead</p>
      <p className="hero-location"><MapPin size={15} aria-hidden="true"/> Toronto, Canada</p>
      <h1 className="hero-name" id="hero-name" aria-label="John Parker.">
       <span className="cinema-title-line">John</span>{' '}
       <span className="cinema-title-line">Parker.</span>
      </h1>
      <p className="hero-intro">I build web products and lead the teams that ship them. For over 20 years, I’ve taken ideas from early prototypes to production, working across design, architecture, and engineering.</p>
      <div className="hero-actions">
       <a className="primary explore-all" href="#work">Explore all projects <ArrowUpRight size={17} aria-hidden="true"/></a>
       <a className="secondary" href="#experience">My experience <ArrowUpRight size={17} aria-hidden="true"/></a>
      </div>
     </div>
     <figure className="portrait-scene" data-parallax="-56">
      <div className="portrait-outline" aria-hidden="true"/>
      <div className="cinema-portrait-aura" aria-hidden="true"/>
      <img className="portrait-image w-full" src={`${import.meta.env.BASE_URL}images/john-outdoor-glasses.webp`}
       alt="John Parker wearing glasses and a charcoal suit outdoors — AI-assisted portrait based on his photograph"
       fetchPriority="high" width="900" height="1125"/>
     </figure>
    </div>
    <div className="hero-utility">
     <a className="cinema-scroll" href="#systems"><ArrowDown size={19} aria-hidden="true"/> Scroll to continue</a>
     <div className="hero-connect-links">
      <button type="button" aria-haspopup="dialog" onClick={onContact} className="hero-contact-email">
       <Mail size={18} aria-hidden="true"/><span>Get in touch</span>
      </button>
      <a href="https://github.com/jp0624/" target="_blank" rel="noreferrer" className="hero-contact-social">
       <Github size={18} aria-hidden="true"/><span>GitHub</span>
      </a>
      <a href="https://www.linkedin.com/in/jp0624/" target="_blank" rel="noreferrer" className="hero-contact-social">
       <Linkedin size={18} aria-hidden="true"/><span>LinkedIn</span>
      </a>
     </div>
    </div>
   </div>
  </section>
 );
}
export function TechnicalScene() {
 return (
  <section id="systems" className="technical-scene cinema-interlude" aria-labelledby="cinema-interlude-title">
   <div className="cinema-screen">
    <img src={`${import.meta.env.BASE_URL}images/cobalt-glass-interlude.webp`} alt=""
      loading="lazy" decoding="async" className="cinema-screen-art" width="1600" height="900"/>
    <div className="cinema-screen-copy section-inner">
     <p className="eyebrow">CLARITY IN THE COMPLEXITY</p>
     <h2 id="cinema-interlude-title">Good systems.<br/><em>Better experiences.</em></h2>
     <p>Architecture that supports the product.<br/>Interfaces that respect the person using it.<br/>Teams that take ownership of both.</p>
    </div>
    <div className="cinema-screen-track" aria-hidden="true"><span/></div>
   </div>
  </section>
 );
}
export function Career(){return <section id="experience" className="border-t border-[var(--line)] px-[5%] py-16 md:py-24"><Reveal className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><div className="md:sticky md:top-28 md:self-start"><p className="eyebrow">04 / THE PATH SO FAR</p><h2 className="mt-5 text-4xl leading-tight tracking-tight md:text-5xl">Built over time.<br/><span className="text-[var(--muted)]">Still curious.</span></h2><p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">Agency pace. Product depth. Enterprise complexity. A career built around turning difficult problems into clear, achievable plans.</p><p className="max-w-sm text-xs text-[var(--muted)]">Roles and dates are presented as listed in my resume; some engagements overlap.</p></div><div>{roles.map(r=><article key={r.company} className="border-t border-[var(--line)] py-7"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="mb-1 text-2xl font-medium tracking-tight">{r.company}</h3><span className="text-[10px] text-[var(--muted)]">{r.dates}</span></div><p className="mb-3 text-sm font-medium">{r.role}</p><p className="text-sm leading-relaxed text-[var(--muted)]">{r.body}</p><p className="mb-0 font-mono text-[10px] text-[var(--muted)]">{r.stack}</p></article>)}</div></Reveal><div className="mt-16 grid gap-7 border-t border-[var(--line)] pt-8 md:grid-cols-2"><div><p className="eyebrow">EDUCATION / BUSINESS</p><h3 className="mb-2 mt-4 text-xl">University of Toronto</h3><p className="text-sm text-[var(--muted)]">Bachelor’s Degree, Business Commerce<br/>Marketing, finance and organizational behaviour.</p></div><div><p className="eyebrow">EDUCATION / TECHNOLOGY</p><h3 className="mb-2 mt-4 text-xl">CDI College</h3><p className="text-sm text-[var(--muted)]">Network Administration & Computer Science<br/>Software development, systems and networking.</p></div></div></section>}
export function Skills(){return <section id="skills" className="skills-section py-16 md:py-24"><div className="section-inner"><Reveal><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">05 / A CONNECTED TOOLKIT</p><h2 className="mb-0 mt-5 text-4xl tracking-tight md:text-5xl">Depth meets range.</h2></div><p className="mb-0 max-w-sm text-sm text-[var(--muted)]">The tools change. Clear thinking, good judgment and a focus on people remain.</p></div><div className="grid gap-6 md:grid-cols-3">{skills.map((s,i)=><div key={s.title} className="toolkit-card rounded-xl border border-[var(--line)] p-7"><span className="font-mono text-xs text-[var(--muted)]">0{i+1}</span><h3 className="mb-6 mt-6 text-xl font-medium">{s.title}</h3><ul className="m-0 list-none space-y-3 p-0 text-sm text-[var(--muted)]">{s.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div><div className="mt-14 border-t border-[var(--line)] pt-8"><p className="eyebrow">SELECTED CLIENT & BRAND EXPERIENCE</p><div className="client-groups"><div><h3>Food &amp; agriculture</h3><p>A&amp;W · Maple Leaf Foods · Prime Meats · Dempsters · Olivieri · Villagio · Tenderflake · Canola Council of Canada</p></div><div><h3>Beer &amp; beverages</h3><p>Molson Coors Corporate · Molson Canadian · Coors Light International · Rickards Red · Miller Genuine Draft · Molson M · Molson Export · Creemore Springs</p></div><div><h3>Children’s media &amp; entertainment</h3><p>PBS Kids · TVO Kids · Nickelodeon · Odd Squad · Annedroids · Dino Dan · Dino Dana</p></div><div><h3>News &amp; publishing</h3><p>Postmedia · Toronto Sun · Windsor Star · Ottawa Citizen · Vancouver Sun</p></div><div><h3>Health, home &amp; consumer brands</h3><p>AbbVie · Rinvoq &amp; Skyrizi · Reckitt Benckiser · Durex · Lysol · Air Wick</p></div><div><h3>Technology, travel &amp; sport</h3><p>Corel · Toronto Pearson · Movati Fitness · Pennzoil · AIFL · American Indoor Football League · NAFL · North American Football League</p></div></div><p className="mb-0 mt-5 text-[10px] text-[var(--muted)]">Experience across roles and engagements, as listed in my resume.</p></div></Reveal></div></section>}
