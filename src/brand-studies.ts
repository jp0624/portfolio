import projects from './projects.json';

type Direction = [name: string, ink: string, paper: string, accent: string, path: string, idea: string];
const directions: Record<string, Direction> = {
  'jp-labs': ['JP Labs','#262421','#e8dfce','#0020ce','M17 28 35 17 53 28 35 39z M17 39l18 11 18-11 M17 50l18 11 18-11','Offset stone courses suggest an assembly in progress. The cobalt edge reads as a drawn construction line.'],
  showscenes: ['ShowScenes','#201335','#f1e7ff','#a962e9','M14 24h44v29H14z M24 24l8-12 M43 24l8-12 M31 31l13 8-13 8z','A clapper and play triangle make one frame for discovery, trailers, and the people behind a film.'],
  'draft-buzzer': ['Draft Buzzer','#182b46','#f8e9cf','#e77329','M37 11 18 39h16l-2 22 22-31H38z M12 26h10 M49 49h11','A bolt cuts through a scoreboard-like silhouette. The orange accent conveys the moment a draft pick goes on the clock.'],
  evivids: ['eVivids','#0020ce','#f1f2f9','#c0ccff','M16 20l20-4 4 21-20 4z M37 30l20-4 4 21-20 4z','Offset geometry gives the studio a construction language for the existing cobalt identity.'],
  'js-helpers': ['Dev Helpers','#2b221e','#f2e3d6','#be7349','M24 19 11 35l13 16 M48 19l13 16-13 16 M42 14 30 56','A compact code operator becomes a maker’s mark. Copper and warm paper give technical reference material a tactile feel.'],
  'fulltime-press': ['Fulltime Magazine','#292522','#f4e4c4','#9e392b','M18 15h36v44H18z M25 25h22 M25 34h22 M25 43h12 M12 22v37h42','A folded publication uses a strong headline rule and a compact column to suggest an independent sports desk.'],
  realestate: ['Realty Property Search','#221f27','#f5e5e8','#ae3545','M35 61s-17-14-17-29a17 17 0 1 1 34 0c0 15-17 29-17 29z M27 34l8-8 8 8v8H27z','A home silhouette sits inside a map marker, tying neighbourhood browsing to property discovery.'],
  sinkingship: ['Sinking Ship Entertainment','#173341','#e0f1f1','#bd6c45','M15 40h43l-10 13H24z M33 15v25 M35 18l17 16H35 M10 61q8-7 16 0t16 0 16 0','A geometric sail and rolling water form an editorial illustration around the studio name.'],
  'after-hours-dodgeball': ['After Hours','#281b3d','#f0e5fc','#b96ae0','M53 26a16 16 0 1 1-24 21 M32 45A16 16 0 0 1 53 26 M10 32h18 M14 43h10 M22 21h12','Speed lines cut into a ball silhouette. Midnight violet sets the tone for a late-game court.'],
  'beat-bugs': ['Beat Bugs','#253126','#f1efcb','#a16b2a','M24 48a12 12 0 1 0 24 0V31a12 12 0 1 0-24 0z M30 22l-8-9 M42 22l8-9 M18 37h36 M36 38v19','A beetle’s shell splits like a rhythm grid. The compact silhouette can sit on an instrument button.'],
  oddsquad: ['Odd Squad','#29223a','#f8efd8','#b25c30','M19 16h34v28L36 59 19 44z M29 30h14 M29 38h9','A rounded shield borrows its structure from an agent’s field notebook for a portfolio-only presentation.'],
  'signal-room': ['Signal Room','#252932','#edeefe','#666cd0','M11 40h13l7-18 9 30 7-19h14 M11 56h50','A pulse cuts across a horizontal baseline, so the mark reads as a change in service health at small sizes.'],
  'le-chat': ['Le-Chat Real Estate','#3b2727','#f7eee5','#bf664a','M15 35l21-18 21 18 M22 32v23h28V32 M31 55V42h10v13','The outline of a house sits over a square doorway. The red-clay accent connects the diagram to the original real-estate work.'],
  'robots-vue-vite': ['Robbie’s Present Delivery','#243753','#e9f2fc','#4f77ba','M18 26h36v29H18z M36 26V16 M32 16h8 M26 36h4 M42 36h4 M28 46h16','A small robot face uses a single aerial and a parcel-shaped outline to keep the route simulator approachable.'],
  'tiny-machines': ['Tiny Machines','#342c43','#f8ecf4','#b15d97','M36 13v10 M36 49v10 M13 36h10 M49 36h10 M20 20l7 7 M45 45l7 7 M52 20l-7 7 M27 45l-7 7 M36 23a13 13 0 1 1 0 26 13 13 0 0 1 0-26z M36 30v12','A simplified gear acts as an invitation to build. The square-cut spokes echo the pieces available in the workshop.'],
  'management-dashboard-nextjs': ['Target Management','#242d33','#e6eef1','#507985','M15 54V18 M15 54h43 M24 45V35 M36 45V25 M48 45V16 M43 16h10','An ascending chart ends in a horizontal target. It represents both a numeric goal and the history of changes behind it.'],
  'lidar-point-cloud-viewer': ['LiDAR Intersection','#241d35','#f2eafd','#845dba','M17 57 55 19 M17 57q-1-22 18-39 M17 57q22 1 39-18 M37 44h1 M46 34h1 M29 27h1 M49 47h1','A scan trace and scattered returns hint at the point cloud without needing a full vehicle illustration.'],
  'cloud-critters': ['Cloud Critters','#274052','#e1f4fc','#5288a5','M17 46a10 10 0 0 1 2-20 15 15 0 0 1 28-3 12 12 0 1 1 5 23z M28 34h1 M42 34h1 M32 41h6','Two eyes and a little smile turn a cloud shape into a weather character.'],
  'agent-bench': ['Agent Bench','#29263b','#eceafb','#7164a9','M13 18h46v35H13z M22 28l7 6-7 6 M35 40h13 M21 60h30','A prompt and baseline fit inside an evaluation console. The mark reads as a workbench before it reads as a mascot.'],
  'shadow-theatre': ['Shadow Theatre','#2c2430','#f2e5cf','#aa7542','M16 21h40v29H16z M17 19l19 31 19-31 M28 57h16','Two intersecting light cones create a small stage and suggest how shadow puppets are projected.'],
  'play-zone': ['Play Zone','#362647','#faeafa','#b764ab','M17 19h38v33H17z M27 35h10 M32 30v10 M45 33h1 M49 39h1 M23 57h26','A game-pad becomes a stage, with a cross and two buttons set inside a small show frame.'],
  'vue-crm': ['Le-Chat CRM','#432f35','#f1e1e7','#a35e72','M13 20h46v33H13z M35 27h17 M35 34h14 M35 42h12 M25 31h1 M19 43q6-10 13 0','The contact record works as an icon on its own and extends the real-estate project into a customer-management tool.'],
  lessonfactory: ['Lesson Factory','#292c39','#edf0f8','#697bb4','M16 18h40v36H16z M36 19v34 M23 28h7 M23 37h7 M43 28h7 M43 37h7','An open workbook breaks into repeatable modules, echoing a system for assembling and delivering lessons.'],
  'monster-mail': ['Monster Mail','#383044','#f1e6f7','#a268a7','M13 26h46v28H13z M13 27l23 17 23-17 M21 26l4-11 8 11 M42 26l8-11 3 11','Envelope folds and little horns make the delivery badge recognisable before the title is read.'],
  'notes-dashboard': ['Fieldnotes','#343725','#f1ead7','#8a8650','M19 14h34v44H19z M25 14v44 M33 26h12 M33 34h12 M33 42h8','A bound notebook with an offset margin translates a dashboard for collecting and sorting notes into a familiar object.'],
  'phone-case': ['Case Shop','#332938','#f3e5f0','#a85c8a','M25 11h23q5 0 5 5v41q0 5-5 5H25q-5 0-5-5V16q0-5 5-5z M27 19h9v9h-9z M26 46l7-8 5 5 8-10','A camera cut-out and a zigzag pattern distinguish the device shape from the custom artwork it holds.'],
  'pocket-planet': ['Pocket Planet','#292745','#ece8fb','#8274c6','M52 36a16 16 0 1 1-32 0 16 16 0 0 1 32 0z M12 44q12 4 25-6t23-12 M12 44q18 9 36-1t12-17','An orbit breaks the circle to give the toy world a sense of movement, even as a flat icon.'],
  dbd: ['Survival Game Interface Study','#2d292a','#efe5df','#9b4a46','M18 20l29 34 M30 15l26 30 M14 35l22 23 M15 53l43-34','A rough slash motif is presented as an independent interface-study emblem.'],
  pearson: ['Airport Careers Study','#243943','#e7f0f1','#4a808e','M11 58h50 M30 48l6-33 6 33 M24 43h24 M16 49h40','A perspective runway forms an arrow to frame a navigation and careers design study.'],
  'docker-next-firebase-auth': ['Authentication Starter','#262e45','#eaf0fa','#637cbe','M36 12l20 8v15q0 12-20 24-20-12-20-24V20z M29 37l5 5 10-13','A checked shield reduces the account starter to a simple signal for verification.'],
  'air-call': ['Call Activity Feed','#27363e','#e5eff4','#5a8798','M22 16l8 10-5 6q4 9 14 14l6-5 11 8q-8 14-22 7-17-8-24-26-3-8 12-14z','The handset silhouette doubles as a directional path for a portfolio study about call records and follow-up.'],
  sportsbooks: ['SportsBooks','#3a2e33','#f4e8ec','#a55f77','M15 18h42v37H15z M25 45l22-18 M25 29h1 M46 43h1','A percentage symbol sits inside a clean calculator frame and suggests comparison at a glance.'],
  jpchess: ['JP Chess','#302a27','#f0e5d5','#98724b','M22 55v-8l9-11-8-6 15-15 10 7 3 25v8z M19 61h35 M37 26h1','The knight’s angular profile gives the chess app a recognisable mark that stays legible on a board tile.'],
  availability: ['Meeting Availability','#2b3544','#eaf0fc','#607dc1','M15 22h42v35H15z M15 32h42 M25 16v11 M47 16v11 M29 44l5 5 11-11','A checked date communicates the end of a scheduling flow in a single compact symbol.'],
  'echo-byte': ['Echo Byte','#252225','#f0e9eb','#946d83','M13 36h10l5-13 8 26 8-20 5 7h10','A pulse provides a supporting motif for the existing Echo Byte wordmark and its black-and-white presentation.'],
  dayt: ['DAYT','#352025','#fce8ea','#b72d49','M15 50h42 M23 45a13 13 0 0 1 26 0 M36 17v8 M18 25l5 5 M54 25l-5 5','A rising horizon works as a supporting social crop for the original high-contrast DAYT lettering.'],
  'le-chat-identity': ['Le-Chat · Brand Identity','#382b29','#f6e9df','#b36950','M16 55V20h14 M56 55H42V20h14 M16 55h16 M42 20v35','Two offset letterforms explore an architectural supporting monogram for the original Le-Chat identity.'],
  'le-chat-web': ['Le-Chat · Web Direction','#273341','#e6edf5','#667da2','M15 18h42v36H15z M15 28h42 M24 45l8-10 8 10 M41 36h9 M41 42h9','A browser frame turns the archived web direction into a supporting stamp for screenshots and presentation boards.'],
  'le-chat-print': ['Le-Chat · In Print','#382e26','#f4e7d8','#af7050','M13 24h45v29H13z M19 17h43v28 M21 33h13 M21 41h24','Two overlapping card shapes carry the spacing and layering of the original business-card presentation.'],
  ventus: ['Ventus · Branding Package','#28332b','#eff2e7','#637b65','M12 27q15-12 29-2t18 1 M12 37q15-10 27 0t20 0 M12 47q12-7 23 0t18 0','Stacked wind lines offer a supporting motif for the existing Ventus design package.'],
};

const archive = [
  {id:'echo-byte', art:'echo-logo.svg', url:'https://www.echobite.ca/'},
  {id:'dayt', art:'dayt-logo.svg', url:'https://www.dayt.ca/'},
  {id:'le-chat-identity', art:'le-chat-logo.png', url:'https://drive.google.com/file/d/1vnr5CjXnGgL2VcGIMthOIR8zaMvgsNRI/view', alternate:'https://drive.google.com/file/d/18-xdUNyqRKLPyyubvA87XE1FYIQOZMme/view'},
  {id:'le-chat-web', art:'le-chat-web.webp', url:'https://drive.google.com/file/d/1JS57uZoJWn8Bj29Q2HVWlQEN9b1-X39g/view'},
  {id:'le-chat-print', art:'le-chat-card.webp', url:'https://drive.google.com/file/d/1SvQH3d0s3RXSbklOWuvVLa-x1GKJHfVs/view', alternate:'https://drive.google.com/file/d/1_57Gx3oBqYCCNWqgi_bIsAFrtQ6vupbL/view'},
  {id:'ventus', art:'ventus.png', url:'https://www.figma.com/design/35BAYfhbccFO0rv5ah78zg/VENTUS?node-id=102-2'},
];
const originals = new Map(archive.map(item => [item.id,item]));
const thirdParty = new Set(['sinkingship','oddsquad','lessonfactory','dbd','pearson','air-call']);
export const featuredBrandIds = ['jp-labs','evivids','showscenes','draft-buzzer','js-helpers','fulltime-press',...archive.map(item=>item.id)];

export const brandStudies = Object.entries(directions).map(([id, [name, ink, paper, accent, path, idea]]) => {
  const project = projects.find(item=>item.id===id);
  const original = originals.get(id);
  return {
    id, name, ink, paper, accent, path, idea,
    live: original?.url ?? project?.live ?? 'https://jplabs.ca/',
    original: original?.art ?? (id==='evivids' ? 'evivids-logo.svg' : undefined),
    alternate: original?.alternate,
    image: original ? 'design/'+original.art : project?.image ?? 'images/engineering-sculpture.webp',
    type: original || id==='evivids' ? 'Archive extension' : thirdParty.has(id) ? 'Unofficial portfolio study' : 'Portfolio identity concept',
  };
});
export type BrandStudy = typeof brandStudies[number];
