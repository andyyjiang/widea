// Campus + bathroom data. Building coordinates come from OpenStreetMap.
// Bathrooms come from shit-list/reports/Best USC bathrooms.md (r/USC threads 2019–2026 + USC's all-gender restroom list).
// quirk = a verbatim student quote, or '' when there is none. '?' = unknown floor/stall count.

export const CAMPUSES = [
  { slug: 'usc', name: 'USC', full: 'University of Southern California', domains: ['usc.edu'], live: true,
    colors: ['#990000', '#ffcc00'], tag: 'Open',
    center: [-118.2855, 34.0213], bounds: [[-118.2925, 34.0170], [-118.2785, 34.0270]],
    landmark: { name: 'Tommy Trojan', lngLat: [-118.285435, 34.020568] } },
  { slug: 'ucla', name: 'UCLA', full: 'University of California, Los Angeles', domains: ['ucla.edu'], live: false, colors: ['#2774ae', '#ffd100'], tag: 'Coming soon' },
  { slug: 'stanford', name: 'Stanford', full: 'Stanford University', domains: ['stanford.edu'], live: false, colors: ['#8c1515', '#ffffff'], tag: 'Coming soon' },
  { slug: 'berkeley', name: 'Berkeley', full: 'UC Berkeley', domains: ['berkeley.edu'], live: false, colors: ['#003262', '#fdb515'], tag: 'Coming soon' },
  { slug: 'nyu', name: 'NYU', full: 'New York University', domains: ['nyu.edu'], live: false, colors: ['#57068c', '#ffffff'], tag: 'Coming soon' },
];

// [lng, lat] from OSM building centroids
export const BUILDINGS = {
  village: { n: 'USC Village', ll: [-118.2848, 34.02495] },
  occ: { n: 'Caruso Catholic Center', ll: [-118.28344, 34.02508] },
  lyon: { n: 'Lyon Center / PE Building', ll: [-118.288415, 34.024402] },
  sca: { n: 'School of Cinematic Arts (SCA)', ll: [-118.28644, 34.02342] },
  sci: { n: 'Cinematic Arts, SCI building', ll: [-118.28762, 34.02381] },
  kdc: { n: 'Kaufman Dance Center (KDC)', ll: [-118.28519, 34.02365] },
  her: { n: 'Heritage Hall', ll: [-118.28686, 34.02254] },
  kap: { n: 'Kaprielian Hall (KAP)', ll: [-118.29102, 34.02241] },
  mrf: { n: 'Social Work (MRF)', ll: [-118.28253, 34.02234] },
  thh: { n: 'Taper Hall (THH)', ll: [-118.284493, 34.02218] },
  asc: { n: 'Annenberg School (ASC)', ll: [-118.28612, 34.02199] },
  wph: { n: 'Waite Phillips Hall (WPH)', ll: [-118.28383, 34.02196] },
  leavey: { n: 'Leavey Library', ll: [-118.282881, 34.021772] },
  mcb: { n: 'Michelson Center (MCB)', ll: [-118.28962, 34.02174] },
  sgm: { n: 'Seeley G. Mudd (SGM)', ll: [-118.288977, 34.02147] },
  dmc: { n: 'Medicine Crow Center (ex-VKC)', ll: [-118.28372, 34.02116] },
  adm: { n: 'Bovard', ll: [-118.28556, 34.02098] },
  ann: { n: 'Wallis Annenberg Hall (ANN)', ll: [-118.287047, 34.020801] },
  ohe: { n: 'Olin Hall (OHE)', ll: [-118.2895, 34.02069] },
  tcc: { n: 'Ronald Tutor Campus Center', ll: [-118.286373, 34.020331] },
  stu: { n: 'Student Union', ll: [-118.28565, 34.0202] },
  doheny: { n: 'Doheny Library', ll: [-118.283732, 34.020166] },
  rth: { n: 'Ronald Tutor Hall (RTH)', ll: [-118.289852, 34.020085] },
  hed: { n: 'Hedco Petroleum & Chemical Eng. (HED)', ll: [-118.28901, 34.02017] },
  ahf: { n: 'Allan Hancock Foundation (AHF)', ll: [-118.28489, 34.01957] },
  zhs: { n: 'Zumberge Hall (ZHS)', ll: [-118.28634, 34.01932] },
  fertitta: { n: 'Fertitta Hall', ll: [-118.282569, 34.018693] },
  vpd: { n: 'Dauterive Hall (VPD)', ll: [-118.28374, 34.01892] },
  mhp: { n: 'Mudd Hall of Philosophy (MHP)', ll: [-118.28693, 34.01863] },
  jkp: { n: 'Popovich Hall (JKP)', ll: [-118.282955, 34.018809] },
};

const raw = [
  ['b1','adm','Bovard lobby all-gender single','1','all',1,0,1,'my peaceful shits in the single, lockable bathroom in the lobby of Bovard'],
  ['b2','adm','Auditorium-side restrooms','1','u','?',0,0,'Also has huge regular bathrooms that are usually dead.'],
  ['b3','adm','Bovard tower','?','u','?',0,0,'Up in the Bovard tower'],
  ['k1','kdc','KDC 283 all-gender','2','all',1,0,1,'Kaufman dance school, second floor, single-person gender neutral bathrooms. Amazing. Clean. Safe haven.'],
  ['k2','kdc','Top (3rd) floor','3','u','?',0,0,'Kaufman 3rd floor very clean'],
  ['sc1','sci','SCI restrooms','?','u','?',0,0,'bathrooms in SCA/SCB/SCI are always clean and the toilets are shorter so they\'re much more ergonomic'],
  ['sc2','sca','SCA east-facing restrooms, floors 2–3','2–3','u','?',0,0,'Also usually the eastern-facing bathrooms on the 2nd and 3rd floors, and bathrooms in soundstage buildings'],
  ['sc4','sca','SCA 4th floor','4','u','?',0,0,'SCA. Especially 4th floor. Xoxo, I am a certified public restroom hater.'],
  ['scl','sci','SCI L182 all-gender (basement)','LL','all',1,0,1,'Gender neutral bathroom in the SCI basement'],
  ['w1','wph','WPH upper floors (580 / 582)','5','all',1,0,1,'Go to the quieter floors of WPH. So, essentially everything past the Basement and the first two floors.'],
  ['w2','wph','WPH 1st floor','1','u','?',0,0,'first floor of wph'],
  ['tp1','thh','THH 100 / 183A-B office singles','1','all',1,0,1,'the bathroom is so nice that they literally had to put up a sign that said to be mindful of other people and not take too long.'],
  ['tp2','thh','THH 283A-B / 383A-B singles','2–3','all',1,0,1,'For private bathrooms go to THH, language offices on both 1st and second floor.'],
  ['tpb','thh','Basement, by the elevator','B','u','?',0,0,'Basement at THH. Literally as soon as you exit the elevator'],
  ['tpm','thh','Main 1st-floor women\'s restroom','1','w','?',0,0,'THH first floor women\'s is THE WORSTTTT.'],
  ['dhb','doheny','Basement, by the Holocaust archives','B','u','?',0,0,'Doheny\'s basement bathrooms are the loneliest for sure…and maybe a little bit haunted too'],
  ['dh1','doheny','114C / 114D singles','1','all',1,0,1,''],
  ['vp1','vpd','Basement / bottom floor','B','u','?',0,0,'VPD basement'],
  ['vp2','vpd','Upper floors (not the 1st)','Upper','u','?',0,0,'VPD except 1st floor (MY FAVORITE)'],
  ['tc4','tcc','4th floor single, above Admissions','4','u',1,0,1,'There is a single person bathroom on the 4th floor above admissions center/TCC. Private & large!'],
  ['tcb','tcc','Ballroom level (“RTCC basement”)','LL','u','?',0,0,'RTCC basement where the ballroom is. ALWAYS clean and empty, about 30 stalls all ripe for the picking.'],
  ['tc3','tcc','3rd floor','3','u','?',0,0,'My go to spot was 3rd floor of the campus center. Convenient, usually quiet, and always clean'],
  ['tc2','tcc','TCC 287 all-gender','2','all',1,0,1,''],
  ['vg1','village','Public restroom, between Amazon lockers & Credit Union','1','u','?',0,0,'There is a bathroom right next to the USC credit union. It looks like a storefront almost, but it\'s not'],
  ['vg2','village','Trader Joe’s','1','u','?',0,0,'Trader Joe\'s has two bathrooms, right of the dairy case. Sometimes they have a line.'],
  ['vg3','village','Residential lobby restroom','1','u','?',0,0,'the lobby has a really nice big bathroom. u just need someone to open the main door to the building for you since ur ID won\'t unlock it'],
  ['h1','her','Lower level (L183/L191/L192); or go in and right','L','all',1,0,1,'Hardly anyone uses them except for the employees in Heritage Hall and even they use a different one.'],
  ['z1','zhs','Basement (first Trousdale door, down and around)','B','u','?',0,0,'They never had anyone in them, and they are always super clean.'],
  ['a1','ann','Wallis Annenberg Hall 3rd floor','3','u','?',0,0,'Annenburg (ANN) 3rd floor best one so far 8.1'],
  ['an4','ann','Wallis Annenberg Hall 4th floor','4','u','?',0,0,'Annenberg 3rd and 4th floor are solid choices depending on the time of day.'],
  ['as1','asc','ASC 3rd-floor office singles (384/385)','3','all',1,0,1,'old annenberg building, third floor where the offices are. They have single/private bathrooms there lol'],
  ['ff5','fertitta','5th floor','5','u','?',0,0,'Fertitta 5th floor - avg toilet paper but always empty'],
  ['ffx','fertitta','Fertitta restrooms (floor not given)','?','u','?',0,0,'Fertitta Hall. Lots of stalls and pretty clean.'],
  ['r1','rth','Restrooms behind the dining area','?','u','?',0,0,'Go-to for me is RTH (the bathroom behind the bustling dining area, where deliveries go). Convenient spot and low-traffic'],
  ['o1','ohe','OHE singles (280 / 381 / 581 / 582A)','2, 3, 5','all',1,0,1,'OHE: there is one private bathroom on each floor I believe'],
  ['mr1','mrf','MRF upper floors (351)','3','all',1,0,1,''],
  ['mc1','mcb','Michelson (MCB)','?','u','?',0,0,'MCB top tier'],
  ['u1','stu','Student Union basement','B','u','?',0,0,'Basement of Student Union, never anyone there'],
  ['sgu','sgm','SGM upper floors','Upper','u','?',0,0,'No better spot since upper floors are all just offices that are cleared out by 4pm'],
  ['kp1','kap','KAP 3rd / 4th floors','3–4','u','?',0,0,'3rd and 4th floors are good'],
  ['hd1','hed','HED 200 / 201 singles','2','all',1,0,1,'There\'s also clean private ones on the 2nd floor of the Petroleum Engineering building'],
  ['ah1','ahf','AHF 1st floor, near the auditorium','1','all',1,0,1,'AHF first floor near the auditorium. Private bathroom with your own granite countertop sink'],
  ['oc1','occ','Catholic Center, behind Ministry of Coffee','?','u','?',0,0,'Catholic student center behind ministry of coffee. There\'s even an entrance from outdoors directly to the throne.'],
  ['m1','mhp','MHP 115 single','1','all',1,0,1,'Mudd Hall First floor bathroom'],
  ['lyb','lyon','PE building basement','B','u','?',0,0,'The basement of the PE building features some of the quietest bathrooms ever known to mankind.'],
  ['lvx','leavey','Leavey restrooms','?','u','?',0,0,'Avoid leavey it\'s all sorts of sticky and dirty and everyone using it every 5 minutes or so.'],
  ['j1','jkp','Popovich 1st / 2nd floor','1–2','u','?',0,0,'Marshall restrooms suck first and second floor on popovich lock mechanism doesn\'t even work.'],
  ['x1','dmc','Women\'s restroom','?','w','?',0,0,'VKC bathrooms are terrible. They\'re dirty and crammed in the womens room.'],
];

// Placeholder spots from the first version, kept so saved ratings still open. Not shown on the map or in lists.
const retired = [
  ['v1','village','Level 2, by the study lounge','2','all',1,1,1,''],
  ['v2','village','Food hall restrooms','1','m',4,1,0,''],
  ['l1','lyon','Locker room','1','w',6,1,0,''],
  ['l2','lyon','Lobby single','1','all',1,1,1,''],
  ['a2','ann','Ground floor','1','m',3,0,0,''],
  ['t1','tcc','By the food court','1','w',6,1,0,''],
  ['d1','doheny','Ground floor','1','m',4,0,0,''],
  ['d2','doheny','2nd floor, by the reading room','2','w',3,0,0,''],
  ['th2','thh','3rd floor','3','w',3,1,0,''],
  ['s1','sgm','SGM 1st floor','1','all',2,1,0,''],
  ['s2','sgm','RTH 4th floor single','4','all',1,1,1,''],
  ['j2','jkp','Basement','B','w',3,0,0,''],
  ['c1','sca','Lobby','1','all',2,1,0,''],
  ['c2','sca','3rd floor, by the edit bays','3','m',3,1,0,''],
  ['f1','fertitta','1st floor','1','w',5,1,0,''],
  ['f2','fertitta','4th floor','4','all',1,1,1,''],
];
// Old placeholder ids that were the same bathroom as a researched spot.
export const RENAMED = { t2: 'tc4', lv1: 'lvx', lv2: 'lvx', th1: 'tpm' };

// Spots the report says students warn against ('neg') or that need a resident to let you in ('restricted').
const FLAGS = { lvx: 'neg', x1: 'neg', j1: 'neg', tpm: 'neg', vg3: 'restricted' };
// Exact [lng, lat] from OSM nodes: Trader Joe's 5237417649 (vg2); midpoint of Amazon Hub Locker 5237388100
// and USC Credit Union 9591449465 (vg1).
// Access limits from the report's Access column and Conclusion.
const ACCESS = { dh1: 'Student ID scan to enter', dhb: 'Student ID scan to enter', b1: 'Students report Bovard is often closed (2026)', b2: 'Students report Bovard is often closed (2026)', b3: 'Students report Bovard is often closed (2026)', lyb: 'ID swipe to enter' };
const FIXED_LL = { vg2: [-118.28481, 34.02572], vg1: [-118.28522, 34.02568] };

// Spread several bathrooms in one building around its centroid so pins don't stack.
const byB = {};
raw.forEach(r => (byB[r[1]] = byB[r[1]] || []).push(r[0]));
const mk = (a, isRetired) => {
  let [id, b, name, floor, g, stalls, acc, single, quirk] = a;
  // Retired placeholders had made-up details; keep only id, building and name so old ratings still open.
  if (isRetired) { g = 'u'; stalls = '?'; acc = 0; single = 0; quirk = ''; }
  const sib = byB[b] || [id], k = Math.max(0, sib.indexOf(id)), n = sib.length;
  const [lng, lat] = BUILDINGS[b].ll;
  const r = n > 1 ? 16 : 0, th = (k / n) * Math.PI * 2 + 0.6;
  const ll = FIXED_LL[id] ? [...FIXED_LL[id]] : [lng + (r * Math.sin(th)) / (111320 * Math.cos(lat * Math.PI / 180)), lat + (r * Math.cos(th)) / 111320];
  return { id, b, name: isRetired ? name + ' (no longer listed)' : name, floor, g, stalls, acc: !!acc, single: !!single, quirk, flag: (!isRetired && FLAGS[id]) || '', access: (!isRetired && ACCESS[id]) || '', campus: 'usc', ll, retired: !!isRetired };
};
export const SPOTS = raw.map(a => mk(a, false));
export const SP = Object.fromEntries([...SPOTS, ...retired.map(a => mk(a, true))].map(s => [s.id, s]));

// Move ratings/list items saved under old ids to the researched spot; drop list items whose spot no longer exists.
export function migrate(o) {
  let ch = false; const rt = o.ratings || {};
  for (const [a, b] of Object.entries(RENAMED)) {
    if (rt[a]) { if (!rt[b] || (rt[a].last || 0) > (rt[b].last || 0)) rt[b] = rt[a]; delete rt[a]; ch = true; }
  }
  for (const l of o.lists || []) {
    const seen = new Set(), before = (l.items || []).length;
    l.items = (l.items || []).map(it => (RENAMED[it.spot] ? { ...it, spot: RENAMED[it.spot] } : it))
      .filter(it => SP[it.spot] && !seen.has(it.spot) && seen.add(it.spot));
    if (l.items.length !== before) ch = true;
  }
  return ch;
}

export const LBL = ['Not rated', 'Terrible', 'Very bad', 'Bad', 'Poor', 'Okay', 'Decent', 'Good', 'Very good', 'Great', 'Excellent'];
export const SUBS = [['clean', 'Cleanliness 🧼'], ['priv', 'Privacy 🤫'], ['tp', 'TP quality 🧻'], ['peak', 'Availability at busy times ⏰'], ['vibes', 'Comfort ✨']];
export const TAGS = ['clean', 'dirty', 'quiet', 'busy', 'single-stall', 'good TP', 'bad TP', 'out of order'];
export const G = { all: 'All-gender', m: 'Men’s', w: 'Women’s', mw: 'Men’s & women’s', u: 'Not specified' };
export const floorTxt = s => (s.floor === '?' ? '' : s.floor === 'B' ? 'Basement' : s.floor === 'LL' || s.floor === 'L' ? 'Lower level'
  : s.floor === 'Upper' ? 'Upper floors' : /[–,]/.test(s.floor) ? 'Floors ' + s.floor : 'Floor ' + s.floor);
export const FLAG_TXT = { neg: 'Students advise against', restricted: 'Resident must open the door' };
// Per-spot warning text, counted and dated from the report's "The worst list" section and its th1 row.
const FLAG_NOTE = {
  lvx: 'Negative comments in 3 threads (2019–2026)',
  tpm: '3 negative comments (2019)',
  j1: '1 negative comment (2026)',
  x1: '1 negative comment (2019)',
};
export const flagTxt = s => (s.flag ? FLAG_NOTE[s.id] || FLAG_TXT[s.flag] : '');
// Single-user entries whose name lists more than one room (e.g. "114C / 114D", "183A-B").
const MULTI_ROOM = new Set(['w1', 'tp1', 'tp2', 'dh1', 'h1', 'as1', 'o1', 'hd1']);
export const singleTxt = s => (MULTI_ROOM.has(s.id) ? 'Single-user rooms' : 'Single-user room');
export const stallTxt = s => (s.stalls === '?' ? 'Stalls: ?' : s.stalls + ' stall' + (s.stalls > 1 ? 's' : ''));
