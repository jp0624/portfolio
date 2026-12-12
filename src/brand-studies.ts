import projects from './projects.json';

type Direction = [name: string, ink: string, paper: string, accent: string];
const directions: Record<string, Direction> = {
  'jp-labs': ['JP Labs','#262421','#e8dfce','#0020ce'],
  showscenes: ['ShowScenes','#101116','#f1f1f3','#e62e52'],
  'draft-buzzer': ['Draft Buzzer','#172e59','#fff1d9','#e77537'],
  evivids: ['eVivids','#101014','#f1f2f9','#0020ce'],
  'js-helpers': ['Dev Helpers','#241c17','#f7eee5','#a95d33'],
  'fulltime-press': ['Fulltime Magazine','#10151e','#f3f5ef','#d2ef67'],
  realestate: ['Realty Property Search','#28211f','#f3eeea','#bc3e3a'],
  sinkingship: ['Sinking Ship Entertainment','#125773','#e7f8fb','#37b9d1'],
  'after-hours-dodgeball': ['After Hours','#20272b','#f4efe9','#e9733a'],
  'beat-bugs': ['Beat Bugs','#1a342d','#f2edbd','#a9bc58'],
  oddsquad: ['Odd Squad','#222125','#f4f3e6','#b4212e'],
  'signal-room': ['Signal Room','#101f26','#e6f5f5','#68b6b3'],
  'le-chat': ['Le-Chat Real Estate','#252320','#faf5ee','#af312f'],
  'robots-vue-vite': ['Robbie’s Present Delivery','#172b28','#e5efe3','#b68551'],
  'tiny-machines': ['Tiny Machines','#343d38','#fff5c9','#edaf38'],
  'management-dashboard-nextjs': ['Target Management','#141a2c','#eef0fc','#6f55e5'],
  'lidar-point-cloud-viewer': ['LiDAR Intersection','#172620','#e1eae1','#729b80'],
  'cloud-critters': ['Cloud Critters','#224338','#e7f5e8','#5fa493'],
  'agent-bench': ['Agent Bench','#191728','#f0eaff','#9a75d8'],
  'shadow-theatre': ['Shadow Theatre','#102c3a','#f4e5c6','#bd9241'],
  'play-zone': ['Play Zone','#29162f','#fff5e1','#ffc079'],
  'vue-crm': ['Le-Chat CRM','#162a24','#f4f5ea','#9dbb72'],
  lessonfactory: ['Lesson Factory','#202438','#fafbff','#4a64ad'],
  'monster-mail': ['Monster Mail','#3e263d','#fff1dc','#ba8d43'],
  'notes-dashboard': ['Fieldnotes','#111b24','#e7f1f6','#37a9de'],
  'phone-case': ['Case Shop','#1b1723','#f1e9fa','#9971ee'],
  'pocket-planet': ['Pocket Planet','#302239','#f5e7c9','#9fbc76'],
  dbd: ['Survival Game Interface Study','#161417','#f2edeb','#bc2835'],
  pearson: ['Airport Careers Study','#122b57','#f4f6fb','#89b8df'],
  'docker-next-firebase-auth': ['Authentication Starter','#25364e','#eff3f9','#748fb0'],
  'air-call': ['Call Activity Feed','#173b39','#f1f6ee','#b6dc62'],
  sportsbooks: ['SportsBooks','#111c27','#e8f3ff','#35a8df'],
  jpchess: ['JP Chess','#273c32','#f2f3e9','#6a9476'],
  availability: ['Meeting Availability','#3d3020','#fff6dc','#b58a3d'],
  'echo-byte': ['Echo Byte','#202020','#f7f7f7','#2fbcf9'],
  dayt: ['DAYT','#8f1313','#fff2f4','#ff0055'],
  'le-chat-identity': ['Le-Chat · Brand Identity','#502526','#fff','#b03636'],
  'le-chat-print': ['Le-Chat · In Print','#502526','#fff','#b03636'],
  ventus: ['Ventus · Branding Package','#28332b','#eff2e7','#637b65'],
};

const archive = [
  {id:'echo-byte', art:'echo-logo.svg', url:'https://www.echobite.ca/'},
  {id:'dayt', art:'dayt-logo.svg', url:'https://www.dayt.ca/'},
  {id:'le-chat-identity', art:'le-chat-logo.png', url:'https://drive.google.com/file/d/1vnr5CjXnGgL2VcGIMthOIR8zaMvgsNRI/view', alternate:'https://drive.google.com/file/d/18-xdUNyqRKLPyyubvA87XE1FYIQOZMme/view'},
  {id:'le-chat-print', art:'le-chat-card.webp', url:'https://drive.google.com/file/d/1SvQH3d0s3RXSbklOWuvVLa-x1GKJHfVs/view', alternate:'https://drive.google.com/file/d/1_57Gx3oBqYCCNWqgi_bIsAFrtQ6vupbL/view'},
  {id:'ventus', art:'ventus.png', url:'https://www.figma.com/design/35BAYfhbccFO0rv5ah78zg/VENTUS?node-id=102-2'},
];
const publishedMarks: Record<string, {url: string; kind: 'logo' | 'icon'}> = {
  showscenes: {url:'https://www.showscenes.ca/favicon.png', kind:'icon'},
  sinkingship: {url:'https://sinkingship.vercel.app/img/global/ss-logo-mobile-blue.png', kind:'logo'},
  'draft-buzzer': {url:'https://draftbuzzer.com/icon.svg?icon.1di06bu5fkuzu.svg', kind:'icon'},
  'js-helpers': {url:'https://devhelpers.ca/favicon.svg', kind:'icon'},
  realestate: {url:'https://jp-realestate.vercel.app/favicon.svg', kind:'icon'},
  oddsquad: {url:'https://www.oddsquadtv.com/oddsquad/img/global/logo-oddsquad.png', kind:'logo'},
  'signal-room': {url:'https://jp-signal-room.vercel.app/favicon.svg', kind:'icon'},
  'le-chat': {url:'https://lechatrealestate.vercel.app/favicon.svg', kind:'icon'},
  'robots-vue-vite': {url:'https://robots-vue-vite.vercel.app/robbie-favicon.png', kind:'icon'},
  dbd: {url:'https://assets.deadbydaylight.com/favicon_f04cf0327a.svg', kind:'icon'},
  pearson: {url:'https://jobs.torontopearson.com/Content/Pearson/images/favicons/apple-touch-icon.png', kind:'icon'},
  'docker-next-firebase-auth': {url:'https://docker-next-firebase-auth.vercel.app/icon.svg?af48607f3cc5ee3f', kind:'icon'},
  'air-call': {url:'https://15e27db3.vercel.app/favicon.svg', kind:'icon'},
};
const originals = new Map(archive.map(item => [item.id,item]));
const thirdParty = new Set(['sinkingship','oddsquad','lessonfactory','dbd','pearson','air-call']);
export const featuredBrandIds = ['jp-labs','evivids','showscenes','draft-buzzer','js-helpers','fulltime-press',...archive.map(item=>item.id)];

export const brandStudies = Object.entries(directions).map(([id, [name, ink, paper, accent]]) => {
  const project = projects.find(item=>item.id===id);
  const original = originals.get(id);
  return {
    id, name, ink, paper, accent,
    description: `See how the existing ${name} artwork is carried into layout proofs, colour references, and mockups.`,
    category: project?.category,
    live: original?.url ?? project?.live ?? 'https://jplabs.ca/',
    original: original?.art ?? (id==='evivids' ? 'evivids-logo.svg' : undefined),
    alternate: original?.alternate,
    publishedMark: publishedMarks[id],
    archivedMark: id==='le-chat-print' ? 'le-chat-logo.png' :
      id==='evivids' ? 'evivids-logo.svg' :
      original?.art && /(?:-logo\.svg|-logo\.png)$/.test(original.art) ? original.art : undefined,
    image: original ? 'design/'+original.art : project?.image ?? 'images/engineering-sculpture.webp',
    type: original || id==='evivids' ? 'Archive extension' : thirdParty.has(id) ? 'Unofficial portfolio study' : 'Identity study',
  };
});
export type BrandStudy = typeof brandStudies[number];
