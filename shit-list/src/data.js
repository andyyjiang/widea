// Campus + bathroom data. Building coordinates come from OpenStreetMap.
// Individual bathrooms (floors, stall counts, quirks) are SAMPLE data for the prototype.

export const CAMPUSES = [
  { slug: 'usc', name: 'USC', full: 'University of Southern California', domains: ['usc.edu'], live: true,
    colors: ['#990000', '#ffcc00'], tag: 'Fight On (and Flush)',
    center: [-118.2855, 34.0213], bounds: [[-118.2925, 34.0170], [-118.2785, 34.0270]],
    landmark: { name: 'Tommy Trojan', lngLat: [-118.285435, 34.020568] } },
  { slug: 'ucla', name: 'UCLA', full: 'Across town', domains: ['ucla.edu'], live: false, colors: ['#2774ae', '#ffd100'], tag: 'Coming soon (no rush)' },
  { slug: 'stanford', name: 'Stanford', full: 'The Farm', domains: ['stanford.edu'], live: false, colors: ['#8c1515', '#ffffff'], tag: 'Coming soon' },
  { slug: 'berkeley', name: 'Berkeley', full: 'UC Berkeley', domains: ['berkeley.edu'], live: false, colors: ['#003262', '#fdb515'], tag: 'Coming soon' },
  { slug: 'nyu', name: 'NYU', full: 'New York University', domains: ['nyu.edu'], live: false, colors: ['#57068c', '#ffffff'], tag: 'Coming soon' },
];

// [lng, lat] from OSM building centroids
export const BUILDINGS = {
  village:  { n: 'USC Village', ll: [-118.28480, 34.02495] },
  lyon:     { n: 'Lyon Center', ll: [-118.288415, 34.024402] },
  leavey:   { n: 'Leavey Library', ll: [-118.282881, 34.021772] },
  ann:      { n: 'Wallis Annenberg Hall', ll: [-118.287047, 34.020801] },
  tcc:      { n: 'Ronald Tutor Campus Center', ll: [-118.286373, 34.020331] },
  doheny:   { n: 'Doheny Library', ll: [-118.283732, 34.020166] },
  thh:      { n: 'Taper Hall', ll: [-118.284493, 34.02218] },
  sgm:      { n: 'Seeley G. Mudd (SGM)', ll: [-118.288977, 34.02147] },
  rth:      { n: 'Ronald Tutor Hall (RTH)', ll: [-118.289852, 34.020085] },
  jkp:      { n: 'Popovich Hall (JKP)', ll: [-118.282955, 34.018809] },
  sca:      { n: 'School of Cinematic Arts', ll: [-118.286439, 34.023416] },
  fertitta: { n: 'Fertitta Hall', ll: [-118.282569, 34.018693] },
};

const raw = [
  ['v1', 'village', 'Level 2, by the study lounge', '2', 'all', 1, 1, 1, 'Smells like new construction and ambition.'],
  ['v2', 'village', 'Food hall restrooms', '1', 'm', 4, 1, 0, 'High traffic. Godspeed.'],
  ['l1', 'lyon', 'Locker room', '1', 'w', 6, 1, 0, 'Post-workout chaos, legendary water pressure.'],
  ['l2', 'lyon', 'Lobby single', '1', 'all', 1, 1, 1, 'Single-stall. Lock works. Usually.'],
  ['lv1', 'leavey', 'B1 silent floor', 'B1', 'm', 3, 1, 0, 'Silent floor. Every. Sound. Echoes.'],
  ['lv2', 'leavey', '2nd floor', '2', 'w', 5, 1, 0, 'Finals week: abandon hope.'],
  ['a1', 'ann', '3rd floor', '3', 'all', 2, 1, 0, 'Fancy faucets. Journalists everywhere.'],
  ['a2', 'ann', 'Ground floor', '1', 'm', 3, 0, 0, 'In and out. No questions asked.'],
  ['t1', 'tcc', 'By the food court', '1', 'w', 6, 1, 0, 'Lunch rush = line out the door.'],
  ['t2', 'tcc', '4th floor hideaway', '4', 'all', 1, 1, 1, 'Nobody knows it exists. Keep it that way.'],
  ['d1', 'doheny', 'Ground floor', '1', 'm', 4, 0, 0, 'Gothic architecture, modern plumbing.'],
  ['d2', 'doheny', '2nd floor, by the reading room', '2', 'w', 3, 0, 0, 'Like going in a cathedral. Reverent.'],
  ['th1', 'thh', '1st floor', '1', 'm', 3, 0, 0, 'Between-class sprint destination.'],
  ['th2', 'thh', '3rd floor', '3', 'w', 3, 1, 0, 'The secret humanities stash.'],
  ['s1', 'sgm', '1st floor', '1', 'all', 2, 1, 0, 'Built by engineers. Functional, unloved.'],
  ['s2', 'rth', '4th floor single', '4', 'all', 1, 1, 1, 'Lockable, quiet, spotless (so far).'],
  ['j1', 'jkp', '2nd floor', '2', 'm', 4, 1, 0, 'Business casual bathroom energy.'],
  ['j2', 'jkp', 'Basement', 'B', 'w', 3, 0, 0, 'Dim lighting. Mysterious vibes.'],
  ['c1', 'sca', 'Lobby', '1', 'all', 2, 1, 0, 'Every visit feels like an establishing shot.'],
  ['c2', 'sca', '3rd floor, by the edit bays', '3', 'm', 3, 1, 0, 'Film students at 3am. You have been warned.'],
  ['f1', 'fertitta', '1st floor', '1', 'w', 5, 1, 0, 'Marble everywhere. Business school money.'],
  ['f2', 'fertitta', '4th floor', '4', 'all', 1, 1, 1, 'Executive-level throne.'],
];

// Spread several bathrooms in one building around its centroid so pins don't stack.
const byB = {};
raw.forEach(r => (byB[r[1]] = byB[r[1]] || []).push(r[0]));
export const SPOTS = raw.map(a => {
  const [id, b, name, floor, g, stalls, acc, single, quirk] = a;
  const sib = byB[b], k = sib.indexOf(id), n = sib.length;
  const [lng, lat] = BUILDINGS[b].ll;
  const r = n > 1 ? 16 : 0, th = (k / n) * Math.PI * 2 + 0.6;
  const ll = [lng + (r * Math.sin(th)) / (111320 * Math.cos(lat * Math.PI / 180)), lat + (r * Math.cos(th)) / 111320];
  return { id, b, name, floor, g, stalls, acc: !!acc, single: !!single, quirk, campus: 'usc', ll };
});
export const SP = Object.fromEntries(SPOTS.map(s => [s.id, s]));

export const LBL = ['Not rated', 'Biohazard', 'Crime scene', 'Emergency only', 'Sketchy', 'It’ll do', 'Respectable', 'Solid deuce', 'Hidden gem', 'Spa day', 'Ascended to the heavens'];
export const SUBS = [['clean', 'Cleanliness 🧼'], ['priv', 'Privacy 🤫'], ['tp', 'TP quality 🧻'], ['peak', 'Peak-hour odds ⏰'], ['vibes', 'Vibes ✨']];
export const TAGS = ['hidden gem', 'echoey', 'bidet??', 'finals warzone', 'good signal', 'spa vibes', 'always occupied', 'mystery puddle'];
export const G = { all: 'All-gender', m: 'Men’s', w: 'Women’s' };
