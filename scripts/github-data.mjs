// Saves public GitHub activity to src/github.json. Runs before each deploy.
// If GitHub cannot be reached, the previous snapshot is kept.
import { writeFile } from 'node:fs/promises';

const user = 'shayanbali';
const featured = [
  'mindmap-summarization',
  'fine-tune-whisper-pipeline',
  'fine-tune-mms',
  'brain-disease-diagnosis-gnn',
];

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res;
};

try {
  const [html, repos] = await Promise.all([
    get(`https://github.com/users/${user}/contributions`).then((r) => r.text()),
    get(`https://api.github.com/users/${user}/repos?per_page=100`).then((r) => r.json()),
  ]);

  const counts = new Map(
    [...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)].map((m) => [
      m[1],
      m[2] === 'No' ? 0 : Number(m[2].replace(',', '')),
    ]),
  );
  const days = [...html.matchAll(/<td[^>]*data-date="([^"]+)"[^>]*>/g)]
    .map(([tag, date]) => ({
      date,
      level: Number(tag.match(/data-level="(\d)"/)[1]),
      count: counts.get(tag.match(/\bid="([^"]+)"/)[1]) ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 360 || counts.size < 360) throw new Error('GitHub changed its calendar markup');

  const own = repos.filter((r) => !r.fork);
  const tally = {};
  for (const r of own) if (r.language) tally[r.language] = (tally[r.language] ?? 0) + 1;

  const data = {
    days,
    languages: Object.entries(tally)
      .map(([name, repos]) => ({ name, repos }))
      .sort((a, b) => b.repos - a.repos || a.name.localeCompare(b.name)),
    repos: featured.flatMap((name) => {
      const r = own.find((o) => o.name === name);
      return r ? [{ name, url: r.html_url, description: r.description ?? '', language: r.language ?? '', stars: r.stargazers_count }] : [];
    }),
  };
  await writeFile(new URL('../src/github.json', import.meta.url), JSON.stringify(data) + '\n');
  console.log(`GitHub data saved: ${days.reduce((n, d) => n + d.count, 0)} contributions, ${own.length} repositories`);
} catch (error) {
  console.warn(`Keeping the previous GitHub data: ${error.message}`);
}
