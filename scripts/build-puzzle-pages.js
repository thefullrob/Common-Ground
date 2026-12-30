// Builds static "past puzzle" pages for Common Ground from daily-sets-reviewed.js.
// Usage: node build-puzzle-pages.js <path-to-daily-sets-reviewed.js> <output-dir> [today YYYY-MM-DD]
// Writes <output-dir>/puzzles/<date>/index.html, <output-dir>/puzzles/index.html,
// <output-dir>/sitemap.xml. The sitemap also lists the Ghost Regatta pages. Only days BEFORE today, and only days where every board has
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
  <p class="foot">Common Ground is a free daily Venn diagram word game. <a href="/">Play today's puzzle</a> · <a href="/puzzles/">All past puzzles</a><br>Also daily: <a href="/regatta/">Ghost Regatta, a free racing game</a></p>
</div>
</body>
</html>
`;

const WHERE = { S1: (l) => `${l.A} + ${l.B}`, S2: (l) => `${l.A} + ${l.C}`, S3: (l) => `${l.B} + ${l.C}`, S4: () => 'All three (the center)' };

function boardHtml(levelName, p, stumper) {
  const l = p.labels;
  const tilesSorted = p.tiles.map((t) => t.label).sort((a, b) => a.localeCompare(b));
  const answers = ['S4', 'S1', 'S2', 'S3'].map((slot) => {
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
    <details>
      <summary>Show the solution</summary>
      <ul class="ans">
${answers}
      </ul>
      <p class="decoys"><strong>Decoys</strong> (fit one category at most): ${decoys}</p>
    </details>
  </section>
`;
}

function dayPage(set, i) {
  const newer = days[i - 1]; const older = days[i + 1];
  const title = `Common Ground Venn Diagram Puzzle for ${longDate(set.date)}: Answers and Explanations`;
  const description = `Common Ground, the daily Venn diagram word game, for ${weekday(set.date)}, ${longDate(set.date)}. Categories: ${set.hard.title}. See all three boards with answers and why each tile fits.`.slice(0, 300);
  const canonical = `${SITE}/puzzles/${set.date}/`;
  const tags = [set.theme ? `<span class="tag">${esc(set.theme)}</span>` : '', isSunday(set.date) ? '<span class="tag sunday">Sunday Stumper</span>' : ''].filter(Boolean).join('');
  return head({ title, description, canonical }) + `  <h1>Common Ground Venn Diagram Puzzle: ${weekday(set.date)}, ${longDate(set.date)}</h1>
  <p class="sub">Three boards from the daily word game where you sort tiles into a three-circle Venn diagram. Try them first, then open the solutions.</p>
${tags ? `  <div class="tags">${tags}</div>\n` : ''}  <a class="cta" href="/?day=${set.date}">Play this day's puzzle</a>
  <p class="alt"><a href="/">Or play today's puzzle</a></p>
  <div class="how"><p><strong>How it works:</strong> each board has three categories and eight tiles. Four tiles belong in the overlaps of the Venn diagram: one for each pair of categories, and one in the center that fits all three. The other four are decoys.</p></div>
${STAGES.map(([k, name]) => boardHtml(name, set[k], k === 'hard' && isSunday(set.date))).join('')}  <div class="nav"><span>${older ? `<a href="/puzzles/${older.date}/">&larr; ${longDate(older.date)}</a>` : ''}</span><span class="next">${newer ? `<a href="/puzzles/${newer.date}/">${longDate(newer.date)} &rarr;</a>` : ''}</span></div>
` + foot;
}

function indexPage() {
  const title = 'Past Common Ground Puzzles: Daily Venn Diagram Word Game Archive with Answers';
  const description = 'Every past puzzle from Common Ground, the daily Venn diagram word game, with categories, answers and explanations. Browse by date, then play today\'s puzzle free.';
  let body = head({ title, description, canonical: `${SITE}/puzzles/` }) + `  <h1>Past Common Ground puzzles</h1>
  <p class="sub">Every day's categories, answers and explanations from the daily Venn diagram word game. Today's puzzle is never listed here until the day is over.</p>
  <a class="cta" href="/">Play today's puzzle</a>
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

function sitemap() {
  const race = ['', 'how-to-play/', 'sailing-game/', 'jet-ski-game/', 'hoverboard-game/', 'hang-gliding-game/', 'snowboarding-game/'].map((p) => `${SITE}/regatta/${p}`); // Ghost Regatta, the daily racing game
  const urls = [`${SITE}/`, `${SITE}/puzzles/`, ...race, ...days.map((d) => `${SITE}/puzzles/${d.date}/`)];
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
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(), 'utf8');
console.log(`today=${today} pages=${written} newest=${days[0] && days[0].date} oldest=${days[days.length - 1] && days[days.length - 1].date}`);
