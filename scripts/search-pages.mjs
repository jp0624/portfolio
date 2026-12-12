import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {renderPortfolio, renderInspectorIdentity, renderBrandStudies} from '../node_modules/.portfolio-ssr/prerender.js';

const origin = 'https://jplabs.ca';
const projects = JSON.parse(await readFile('src/projects.json', 'utf8'));
const template = await readFile('dist/index.html', 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const person = {
  '@type': 'Person', '@id': origin + '/#john-parker', name: 'John Parker',
  url: origin + '/', jobTitle: 'Technical Director',
  sameAs: ['https://github.com/jp0624/', 'https://www.linkedin.com/in/jp0624/']
};
function page({path, title, description, image, schema, body}) {
  const url = origin + path;
  const metadata = [
    '<link rel="canonical" href="' + url + '">',
    ...Object.entries({'og:title':title,'og:description':description,'og:type':'website',
      'og:url':url,'og:image':origin+'/'+image,'og:site_name':'John Parker Portfolio'})
      .map(([property, content]) => '<meta property="'+property+'" content="'+escape(content)+'">'),
    '<meta name="twitter:card" content="summary_large_image">',
    '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...schema}).replaceAll('<','\\u003c')+'</script>'
  ].join('\n');
  return template.replace(/(href|src)="\.\//g,'$1="/')
    .replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>')
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/,'<meta name="description" content="'+escape(description)+'">')
    .replace('</head>',()=>metadata+'</head>').replace('<div id="root"></div>',()=>body);
}
const title = 'John Parker | Toronto Technical Director & Full-Stack Engineer';
const portrait = 'images/john-outdoor-glasses.webp';
const home = page({path:'/',title,image:portrait,
  description:'Explore John Parker’s Toronto engineering portfolio, including full-stack applications, interactive websites and technical leadership across 20+ years of software delivery.',
  schema:{'@type':'ProfilePage',url:origin+'/',name:title,mainEntity:person},
  body:'<div id="root">'+renderPortfolio()+'</div><noscript><style>.reveal{opacity:1!important;transform:none!important}</style></noscript>'});
await writeFile('dist/index.html',home);
await mkdir('dist/projects',{recursive:true});
const projectDecisions = {
  'js-helpers': 'I generate a static page for each snippet and article so readers can link directly to an example or guide. The interactive library handles filtering and previews, while accounts and newsletter preferences live under devhelpers.ca.',
  showscenes: 'I built the discovery interface around two distinct kinds of data. Film and cast information comes from TMDB, while each viewer owns their ratings and lists. Keeping these separate lets guests start locally and verified members carry their library across devices.',
  'draft-buzzer': 'I separated player statistics from league scoring rules. One box score can be evaluated under several presets, so managers can compare formats before they create a league and draft their rosters.',
  evivids: 'I lead the studio’s design and engineering work. I kept public service guides and case studies on crawlable pages and put project conversations behind verified accounts. Clients can follow a reply from their inbox back to the same inquiry.'
};
const consultingProjects = new Set(['draft-buzzer', 'showscenes', 'js-helpers']);
const auditUrl = 'https://www.evivids.com/contact?utm_source=jplabs&utm_medium=referral&utm_campaign=website_audit#website-audit';
const paths = ['/'];
for (const project of projects) {
  const {id,title,category,description,image,skills,languages} = project;
  if (!/^[a-z0-9-]+$/.test(id) || paths.includes('/projects/'+id)) throw Error('Invalid project ID: '+id);
  const path = '/projects/'+id;
  paths.push(path);
  const links = [[project.live,'View live project'],[project.alternateLive,'Alternate deployment'],[project.repo,'Source code']]
    .filter(([url])=>url).map(([url,label])=>'<a class="text-link" href="'+escape(url)+'">'+label+' ↗</a>').join(' ');
  const body = '<main class="project-page" data-content-name="'+escape(title)+'"><nav><a class="text-link" href="/#work">← John Parker’s portfolio</a></nav><p class="eyebrow">'+escape(category)+'</p><h1>'+escape(title)+'</h1><p>'+escape(description)+'</p>'
    +(image?'<img src="/'+escape(image)+'" alt="'+escape(project.imageNote || title)+'">':'')
    +(projectDecisions[id]?'<h2>My role and a design decision</h2><p>'+escape(projectDecisions[id])+'</p>':'')
    +'<h2>Technologies and skills</h2><div class="tags">'+[...new Set([...skills,...languages])].map(t=>'<span>'+escape(t)+'</span>').join('')+'</div>'
    +'<div class="card-actions">'+links+'</div>'
    +(consultingProjects.has(id) ? '<h2>Need a technical review of your own site?</h2><p>I work with eVivids clients on performance, accessibility and launch readiness.</p><a class="text-link" href="'+escape(auditUrl)+'">See the eVivids website audit ↗</a>' : '')
    +'</main>';
  await writeFile('dist'+path+'.html',page({path,title:title+' | John Parker',description,image:image||portrait,body,
    schema:{'@type':'CreativeWork',name:title,description,url:origin+path,author:person,keywords:skills}}));
}
const identityPath = '/design/site-launch-inspector';
const identityTitle = 'Site Launch Inspector | Brand Identity';
const identityDescription = 'Explore the Site Launch Inspector identity through sketches, rough proofs, a wordmark, a full logo, a social icon, and a studio poster mockup.';
await mkdir('dist/design', {recursive:true});
await writeFile('dist'+identityPath+'.html', page({
  path:identityPath, title:identityTitle, description:identityDescription,
  image:'screenshots/site-launch-inspector.webp', body:renderInspectorIdentity(),
  schema:{'@type':'CreativeWork', name:identityTitle, description:identityDescription, author:person, url:origin+identityPath}
}));
paths.push(identityPath);
for (const study of renderBrandStudies()) {
  const path = '/design/'+study.id;
  if (!/^[a-z0-9-]+$/.test(study.id) || paths.includes(path)) throw Error('Invalid brand study ID: '+study.id);
  const title = study.name+' | Brand Identity';
  await writeFile('dist'+path+'.html', page({
    path, title, description:study.description, image:study.image, body:study.body,
    schema:{'@type':'CreativeWork',name:title,description:study.description,author:person,url:origin+path}
  }));
  paths.push(path);
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'  <url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n');
