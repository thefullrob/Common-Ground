// Builds static "past puzzle" pages for Common Ground from daily-sets-reviewed.js.
// Usage: node build-puzzle-pages.js <path-to-daily-sets-reviewed.js> <output-dir> [today YYYY-MM-DD]
// Writes <output-dir>/puzzles/<date>/index.html, <output-dir>/puzzles/index.html,
// <output-dir>/puzzles/today/index.html (spoiler-free hints for the live puzzle, never answers),
// <output-dir>/games-like-connections/index.html and <output-dir>/sitemap.xml. The sitemap also lists the Ghost Regatta pages. Only days BEFORE today, and only days where every board has
// explanations and facts. Never touches the game's own files.
const fs = require('fs');
const path = require('path');
const [, , dataPath, outDir, todayArg] = process.argv;
if (!dataPath || !outDir) { console.error('usage: node build-puzzle-pages.js <data.js> <outDir> [today]'); process.exit(2); }
global.window = {};
require(path.resolve(dataPath));
const SETS = window.COMMON_GROUND_DAILY_SETS;
const SITE = 'https://commongroundpuzzle.com';
const GA = 'G-6D1V6P86GC';
const today = todayArg || new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
const STAGES = [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const parse = (d) => { const [y, m, day] = d.split('-').map(Number); return new Date(Date.UTC(y, m - 1, day)); };
const longDate = (d) => { const x = parse(d); return `${MONTHS[x.getUTCMonth()]} ${x.getUTCDate()}, ${x.getUTCFullYear()}`; };
const shortDate = (d) => { const x = parse(d); return `${MONTHS[x.getUTCMonth()].slice(0, 3)} ${x.getUTCDate()}, ${x.getUTCFullYear()}`; };
const weekday = (d) => DAYS[parse(d).getUTCDay()];
const isSunday = (d) => parse(d).getUTCDay() === 0;
const isRich = (set) => STAGES.every(([k]) => set[k] && set[k].tiles.filter((t) => t.correctSlot).every((t) => t.logicNote && t.fact));

const days = SETS.filter((s) => s.date < today && isRich(s)).sort((a, b) => (a.date < b.date ? 1 : -1)); // newest first

const CSS = `
:root{--bg:#f7f0df;--card:#fffdf8;--ink:#162033;--muted:#5b6474;--line:#d8cfbe;--brown:#51341f;--a:#c2410c;--b:#0f766e;--c:#6d28d9;--amber:#b45309}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Avenir Next","Segoe UI",system-ui,sans-serif;line-height:1.5}
a{color:var(--brown)}
.wrap{max-width:720px;margin:0 auto;padding:16px 16px 48px}
.brand{display:block;text-align:center;font-family:Georgia,"Times New Roman",serif;font-weight:700;letter-spacing:.14em;font-size:1.05rem;color:var(--brown);text-decoration:none;padding:6px 0 14px}
h1{font-family:Georgia,"Times New Roman",serif;font-size:1.6rem;line-height:1.2;margin:0 0 6px;text-wrap:balance}
.sub{color:var(--muted);margin:0 0 14px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.tag{border-radius:999px;padding:3px 10px;font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;background:var(--brown);color:#f1e7d2}
.tag.sunday{background:var(--amber);color:#fffbeb}
.cta{display:block;text-align:center;background:var(--brown);color:#fff8e7;text-decoration:none;font-weight:800;border-radius:14px;padding:14px 16px;margin:14px 0 22px}
.board{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin:0 0 16px}
.board h2{font-size:1.02rem;margin:0 0 10px;line-height:1.3}
.level{display:inline-block;font-size:.68rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.cats{list-style:none;padding:0;margin:0 0 12px;display:grid;gap:6px}
.cats li{display:flex;align-items:center;gap:8px;font-weight:700}
.dot{width:12px;height:12px;border-radius:50%;flex:none}
.dot.a{background:var(--a)}.dot.b{background:var(--b)}.dot.c{background:var(--c)}
.tiles{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:0;list-style:none}
.tiles li{border:1px solid var(--line);border-radius:10px;padding:5px 10px;background:#fff;font-size:.92rem}
.label{font-size:.72rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}
details{border-top:1px solid var(--line);padding-top:10px}
summary{cursor:pointer;font-weight:800;color:var(--brown);padding:6px 0;min-height:32px}
.ans{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:12px}
.ans li{border-left:3px solid var(--line);padding-left:10px}
.ans .where{font-size:.72rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ans .tile{font-weight:800;font-size:1.02rem}
.ans p{margin:2px 0 0}
.ans .fact{color:var(--muted);font-size:.93rem}
.decoys{margin:12px 0 0;color:var(--muted);font-size:.93rem}
.nav{display:flex;justify-content:space-between;gap:12px;margin:22px 0 0;font-weight:700}
.nav span{flex:1}.nav .next{text-align:right}
.foot{margin-top:26px;text-align:center;color:var(--muted);font-size:.9rem}
.how{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:0 0 18px}
.how p{margin:0}
.month{margin:22px 0 8px;font-family:Georgia,serif;font-size:1.2rem}
.list{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.list li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:0;display:flex;align-items:stretch;overflow:hidden}
.list a.play{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:12px 14px;text-decoration:none;color:inherit;-webkit-tap-highlight-color:rgba(81,52,31,.15)}
.list a.play:active{background:rgba(81,52,31,.06)}
.list a.ans{flex:none;display:flex;align-items:center;padding:0 14px;border-left:1px solid var(--line);font-size:.8rem;font-weight:700;color:var(--muted);text-decoration:none}
.list a.ans:active{background:rgba(81,52,31,.06)}
.alt{margin:-14px 0 22px;text-align:center;font-size:.9rem}
.alt a{color:var(--muted)}
.list .d{font-weight:800;color:var(--brown)}
.list .th{color:var(--ink);font-weight:400}
.list .t{display:block;color:var(--muted);font-size:.9rem;margin-top:2px}
.list .body{flex:1;min-width:0}
.list .chev{flex:none;color:var(--brown);font-weight:800;font-size:1.3rem;line-height:1}
`;

const head = ({ title, description, canonical }) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:type" content="article" />
  <meta name="theme-color" content="#51341f" />
  <link rel="icon" href="/icon-192.png" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA}');</script>
  <style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <a class="brand" href="/">COMMON GROUND</a>
`;
const foot = `
  <p class="foot">Common Ground is a free daily Venn diagram word game. <a href="/">Play today's puzzle</a> · <a href="/puzzles/today/">Today's hints</a> · <a href="/puzzles/">All past puzzles</a> · <a href="https://www.instagram.com/commongroundpuzzle/">Instagram</a><br>Also daily: <a href="/regatta/">Ghost Regatta, a free racing game</a></p>
</div>
</body>
</html>
`;

const WHERE = { S1: (l) => `${l.A} + ${l.B}`, S2: (l) => `${l.A} + ${l.C}`, S3: (l) => `${l.B} + ${l.C}`, S4: () => 'All three (the center)' };

// Two gentle nudges that never name an answer: one decoy to set aside, then the center tile's first letter.
function hintsHtml(p) {
  const decoy = p.tiles.filter((t) => !t.correctSlot).map((t) => t.label).sort((a, b) => a.localeCompare(b))[0];
  const center = p.tiles.find((t) => t.correctSlot === 'S4').label;
  const words = center.trim().split(/\s+/).length;
  return `    <details>
      <summary>Hint 1: rule one out</summary>
      <p>${esc(decoy)} is a decoy. Leave it in the tray.</p>
    </details>
    <details>
      <summary>Hint 2: the center tile</summary>
      <p>The tile that fits all three categories starts with ${esc(center.trim()[0].toUpperCase())}${words > 1 ? ` and is ${words} words long` : ''}.</p>
    </details>
`;
}

function boardHtml(levelName, p, stumper, hintsOnly) {
  const l = p.labels;
  const tilesSorted = p.tiles.map((t) => t.label).sort((a, b) => a.localeCompare(b));
  const answers = hintsOnly ? '' : ['S4', 'S1', 'S2', 'S3'].map((slot) => {
    const t = p.tiles.find((x) => x.correctSlot === slot);
    return `        <li><div class="where">${esc(WHERE[slot](l))}</div><div class="tile">${esc(t.label)}</div><p>${esc(t.logicNote)}</p><p class="fact">Did you know? ${esc(t.fact)}</p></li>`;
  }).join('\n');
  const decoys = p.tiles.filter((t) => !t.correctSlot).map((t) => esc(t.label)).join(', ');
  return `  <section class="board">
    <span class="level">${stumper ? 'Hard · Sunday Stumper' : levelName}${p.credit ? ` · Puzzle by ${esc(p.credit)}` : ''}</span>
    <h2>${esc(p.title)}</h2>
    <ul class="cats">
      <li><span class="dot a"></span>${esc(l.A)}</li>
      <li><span class="dot b"></span>${esc(l.B)}</li>
      <li><span class="dot c"></span>${esc(l.C)}</li>
    </ul>
    <p class="label">The eight tiles</p>
    <ul class="tiles">
${tilesSorted.map((t) => `      <li>${esc(t)}</li>`).join('\n')}
    </ul>
${hintsHtml(p)}${hintsOnly ? '' : `    <details>
      <summary>Show the solution</summary>
      <ul class="ans">
${answers}
      </ul>
      <p class="decoys"><strong>Decoys</strong> (fit one category at most): ${decoys}</p>
    </details>
`}  </section>
`;
}

function dayPage(set, i) {
  const newer = days[i - 1]; const older = days[i + 1];
  const title = `${shortDate(set.date)}: Common Ground Puzzle Hints and Answers`;
  const description = `Common Ground, the daily Venn diagram word game, for ${weekday(set.date)}, ${longDate(set.date)}. Categories: ${set.hard.title}. Spoiler-free hints first, then answers and why each tile fits.`.slice(0, 300);
  const canonical = `${SITE}/puzzles/${set.date}/`;
  const tags = [set.theme ? `<span class="tag">${esc(set.theme)}</span>` : '', isSunday(set.date) ? '<span class="tag sunday">Sunday Stumper</span>' : ''].filter(Boolean).join('');
  return head({ title, description, canonical }) + `  <h1>Common Ground Venn Diagram Puzzle: ${weekday(set.date)}, ${longDate(set.date)}</h1>
  <p class="sub">Three boards from the daily word game where you sort tiles into a three-circle Venn diagram. Start with the hints, then open the solutions when you're ready.</p>
${tags ? `  <div class="tags">${tags}</div>\n` : ''}  <a class="cta" href="/?day=${set.date}">Play this day's puzzle</a>
  <p class="alt"><a href="/">Or play today's puzzle</a></p>
  <div class="how"><p><strong>How it works:</strong> each board has three categories and eight tiles. Four tiles belong in the overlaps of the Venn diagram: one for each pair of categories, and one in the center that fits all three. The other four are decoys.</p></div>
${STAGES.map(([k, name]) => boardHtml(name, set[k], k === 'hard' && isSunday(set.date))).join('')}  <div class="nav"><span>${older ? `<a href="/puzzles/${older.date}/">&larr; ${longDate(older.date)}</a>` : ''}</span><span class="next">${newer ? `<a href="/puzzles/${newer.date}/">${longDate(newer.date)} &rarr;</a>` : ''}</span></div>
` + foot;
}

function indexPage() {
  const title = 'Past Common Ground Puzzles: Hints, Answers and Archive';
  const description = 'Every past puzzle from Common Ground, the daily Venn diagram word game, with categories, answers and explanations. Browse by date, then play today\'s puzzle free.';
  let body = head({ title, description, canonical: `${SITE}/puzzles/` }) + `  <h1>Past Common Ground puzzles</h1>
  <p class="sub">Every day's categories, answers and explanations from the daily Venn diagram word game. Today's puzzle is never listed here until the day is over.</p>
  <a class="cta" href="/">Play today's puzzle</a>
  <p class="alt"><a href="/puzzles/today/">Stuck? See today's spoiler-free hints</a></p>
`;
  let month = '';
  for (const set of days) {
    const x = parse(set.date); const m = `${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
    if (m !== month) { if (month) body += '  </ul>\n'; body += `  <h2 class="month">${m}</h2>\n  <ul class="list">\n`; month = m; }
    body += `    <li><a class="play" href="/?day=${set.date}" aria-label="Play the puzzle from ${weekday(set.date)}, ${longDate(set.date)}: ${esc(set.hard.title)}"><span class="body"><span class="d">${weekday(set.date)}, ${longDate(set.date)}</span>${set.theme ? `<span class="th"> · ${esc(set.theme)}</span>` : ''}<span class="t">${esc(set.hard.title)}</span></span><span class="chev" aria-hidden="true">&rsaquo;</span></a><a class="ans" href="/puzzles/${set.date}/">Answers</a></li>\n`;
  }
  if (month) body += '  </ul>\n';
  return body + foot;
}

function todayPage(set) {
  const title = `Common Ground Hints for Today, ${shortDate(set.date)}`;
  const description = `Spoiler-free hints for today's Common Ground puzzle, ${longDate(set.date)}. Two nudges for each of the Easy, Medium and Hard boards, with no answers given away.`;
  const latest = days[0];
  return head({ title, description, canonical: `${SITE}/puzzles/today/` }) + `  <h1>Today's Common Ground hints: ${weekday(set.date)}, ${longDate(set.date)}</h1>
  <p class="sub" id="fresh">Two nudges for each board and no answers. The full solutions go up after the day ends.</p>
  <script>(function(){var d=new Date(),p=function(n){return(n<10?'0':'')+n};if(d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())>'${set.date}')document.getElementById('fresh').textContent='These hints are for ${longDate(set.date)}. Hints for the newest puzzle go up overnight, Eastern time.';})();</script>
  <a class="cta" href="/">Play today's puzzle</a>
${STAGES.map(([k, name]) => boardHtml(name, set[k], k === 'hard' && isSunday(set.date), true)).join('')}${latest ? `  <div class="nav"><span><a href="/puzzles/${latest.date}/">&larr; Answers for ${longDate(latest.date)}</a></span></div>\n` : ''}` + foot;
}

// Other people's games, described in our own words. Common Ground is ours and the page says so.
const SIMILAR = [
  ['Connections', 'https://www.nytimes.com/games/connections', 'The New York Times original. Sort words into groups of four that share a common thread.'],
  ['4 x 3', 'https://www.hankgreen.com/fourbythree/', "Hank Green's twist. Four groups of three words, with one extra word shared by every group."],
  ['Categories', 'https://categories.clevergoat.com', 'Sort a grid of words into four secret categories.'],
  ['Word Grid', 'https://wordgrid.clevergoat.com', 'Fill each cell with a word that fits both its row and its column. A good pick if you like overlaps.'],
  ['GeoConnections', 'https://geoconnections.net', 'Group geography clues that share a theme.'],
  ['Connectrade', 'https://oec.world/en/games/connectrade', 'Group exported products by the country they are tied to.'],
  ['Harmonies', 'https://harmonies.io', 'Find groups of four that share a musical theme.'],
];
function similarPage() {
  const title = 'Games Like NYT Connections: 8 Daily Puzzles to Try';
  const description = 'Finished Connections and want another? Eight daily category and grouping games to play in your browser, including one played on a Venn diagram.';
  return head({ title, description, canonical: `${SITE}/games-like-connections/` }) + `  <h1>Games like NYT Connections</h1>
  <p class="sub">Finished today's Connections? Here are eight daily games about finding what things have in common. We make the first one, so we're biased about it.</p>
  <section class="board">
    <span class="level">Our game</span>
    <h2>Common Ground</h2>
    <p>Connections puts each word in one group. Common Ground uses a three-circle Venn diagram, so the answers belong in more than one category at once. You get eight tiles: one for each pair of categories, one for the center that fits all three, and four decoys.</p>
    <p>There are three puzzles a day (Easy, Medium and Hard). It's free and there's no login.</p>
    <a class="cta" href="/">Play today's puzzle</a>
  </section>
${SIMILAR.map(([name, url, copy]) => `  <section class="board">\n    <h2><a href="${url}" rel="noopener">${esc(name)}</a></h2>\n    <p>${esc(copy)}</p>\n  </section>`).join('\n')}
  <p class="foot">Common Ground isn't affiliated with The New York Times or the other games listed here.</p>
` + foot;
}

function sitemap() {
  const race = ['', 'how-to-play/', 'sailing-game/', 'jet-ski-game/', 'hoverboard-game/', 'hang-gliding-game/', 'snowboarding-game/'].map((p) => `${SITE}/regatta/${p}`); // Ghost Regatta, the daily racing game
  const urls = [`${SITE}/`, `${SITE}/puzzles/`, `${SITE}/puzzles/today/`, `${SITE}/games-like-connections/`, ...race, ...days.map((d) => `${SITE}/puzzles/${d.date}/`)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
}

let written = 0;
days.forEach((set, i) => {
  const dir = path.join(outDir, 'puzzles', set.date);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), dayPage(set, i), 'utf8'); written++;
});
fs.mkdirSync(path.join(outDir, 'puzzles'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'puzzles', 'index.html'), indexPage(), 'utf8');
const live = SETS.find((s) => s.date === today);
if (live && STAGES.every(([k]) => live[k])) {
  fs.mkdirSync(path.join(outDir, 'puzzles', 'today'), { recursive: true });
  fs.writeFileSync(path.join(outDir, 'puzzles', 'today', 'index.html'), todayPage(live), 'utf8');
}
fs.mkdirSync(path.join(outDir, 'games-like-connections'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'games-like-connections', 'index.html'), similarPage(), 'utf8');
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(), 'utf8');
console.log(`today=${today} pages=${written} newest=${days[0] && days[0].date} oldest=${days[days.length - 1] && days[days.length - 1].date}`);
