import fs from 'node:fs/promises';
const LOGIN = process.env.GITHUB_LOGIN || 'Lilux12';
const TOKEN = process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error('GITHUB_TOKEN не задан');
  process.exit(1);
}

const PALETTE = ['#ff994f', '#cfb5ff', '#ffd17c', '#f4a8ba', '#a8d7cb', '#b5acbb'];

const query = `
  query ($login: String!) {
    user(login: $login) {
      followers { totalCount }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { contributionCount weekday date }
          }
        }
      }
      repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name } }
          }
        }
      }
    }
  }
`;

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `bearer ${TOKEN}`,
    'Content-Type': 'application/json',
    'User-Agent': 'lilux-profile-cards',
  },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});

if (!response.ok) {
  throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
}

const payload = await response.json();
if (payload.errors) {
  throw new Error(`GraphQL: ${JSON.stringify(payload.errors)}`);
}

const user = payload.data.user;
const repos = user.repositories.nodes;
const stars = repos.reduce((sum, repo) => sum + repo.stargazerCount, 0);
const contributions = user.contributionsCollection.contributionCalendar.totalContributions;
const followers = user.followers.totalCount;
const repoCount = user.repositories.totalCount;

const languageBytes = new Map();
for (const repo of repos) {
  for (const edge of repo.languages.edges) {
    languageBytes.set(edge.node.name, (languageBytes.get(edge.node.name) || 0) + edge.size);
  }
}

const sortedLanguages = [...languageBytes.entries()]
  .map(([name, size]) => ({ name, size }))
  .sort((a, b) => b.size - a.size);

const topLanguages = sortedLanguages.slice(0, 5);
const otherSize = sortedLanguages.slice(5).reduce((sum, lang) => sum + lang.size, 0);
if (otherSize > 0) topLanguages.push({ name: 'другое', size: otherSize });
const totalBytes = sortedLanguages.reduce((sum, lang) => sum + lang.size, 0);

const escapeXml = (value) =>
  String(value).replace(/[<>&'"]/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  }[char]));

const formatNumber = value => value.toLocaleString('ru-RU');

function save(name, height, content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${height}" viewBox="0 0 1000 ${height}" font-family="Segoe UI,Arial,sans-serif">
  <rect width="1000" height="${height}" rx="40" fill="#100e12"/>
  ${content}
</svg>\n`;
  return fs.writeFile(new URL('../assets/' + name + '.svg', import.meta.url), svg);
}

function text(x, y, size, label, fill = '#fff1e5') {
  return `<text x="${x}" y="${y}" font-weight="600" font-size="${size}" fill="${fill}">${escapeXml(label)}</text>\n`;
}

const metrics = [
  [contributions, 'Вклад за год'],
  [repoCount, 'Репозитории'],
  [stars, 'Звёзды'],
  [followers, 'Подписчики'],
];
const summary = metrics.map(([value, label], i) => {
  const x = 36 + i * 241;
  return text(x, 64, 46, formatNumber(value), PALETTE[i]) + text(x, 98, 22, label);
}).join('');
const weeks = user.contributionsCollection.contributionCalendar.weeks;
const step = 932 / weeks.length;
const grid = weeks.map(({contributionDays}, col) =>
  contributionDays.map(({contributionCount: count, weekday}) => {
    const color = count === 0 ? '#29242d' : count < 3 ? '#794128' :
      count < 6 ? '#b95822' : count < 10 ? '#ff8b38' : '#ffcc80';
    return `<rect x="${(36 + step * col).toFixed(2)}" y="${126 + 18 * weekday}" width="${(step - 4).toFixed(2)}" height="14" rx="5" fill="${color}"/>\n`;
  }).join('')
).join('');
// Use the daily snake snapshot when available, otherwise render the calendar.
let activity = grid;
try {
  const snapshot = await fetch('https://raw.githubusercontent.com/Lilux12/Lilux12/output/github-snake-dark.svg');
  if (!snapshot.ok) throw new Error('HTTP ' + snapshot.status);
  const svg = (await snapshot.text()).trim();
  if (!svg.startsWith('<svg ') || !svg.endsWith('</svg>')) throw new Error('Invalid SVG');
  activity = svg.replace(/width="\d+" height="\d+"/, 'x="20" y="106" width="960" height="210"')
    .replaceAll('#FF7A1A', '#cfb5ff').replaceAll('#1A1828', '#29242d')
    .replaceAll('#0C4A6E', '#794128').replaceAll('#0369A1', '#b95822')
    .replaceAll('#0EA5E9', '#ff8b38').replaceAll('#38BDF8', '#ffcc80');
} catch (error) {
  console.warn('Using contribution calendar:', error.message);
}
await save('stats', activity === grid ? 280 : 326, summary + activity);

let x = 36;
let chart = text(36, 52, 30, 'Языки');
const columns = Math.min(3, topLanguages.length);
topLanguages.forEach(({name, size}, i) => {
  const ratio = size / (totalBytes || 1);
  const width = ratio * (928 - 4 * (topLanguages.length - 1));
  chart += `<rect x="${x}" y="76" width="${width}" height="22" rx="10" fill="${PALETTE[i]}"/>\n`;
  x += width + 4;
  const pct = ratio < 0.001 ? '<0,1' : (ratio * 100).toFixed(1).replace('.', ',');
  chart += text(36 + (i % columns) * 314, 143 + Math.floor(i / columns) * 38,
    22, name + '  ' + pct + '%', PALETTE[i]);
});
await save('langs', topLanguages.length > 3 ? 216 : 178, chart);
