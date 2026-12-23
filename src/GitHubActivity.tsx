import { useEffect, useRef, useState } from 'react';
import data from './github.json';

const parse = (date: string) => new Date(`${date}T00:00:00Z`);
const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  parse(date).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });
const plural = (n: number) => `${n} contribution${n === 1 ? '' : 's'}`;

const total = data.days.reduce((n, d) => n + d.count, 0);
const offset = parse(data.days[0].date).getUTCDay();
const weeks = Math.ceil((data.days.length + offset) / 7);
const months = data.days.flatMap((d, i) =>
  d.date.endsWith('-01') ? [{ date: d.date, week: Math.floor((i + offset) / 7) + 1 }] : [],
);
const mostRepos = Math.max(...data.languages.map((l) => l.repos));

function Calendar() {
  const [active, setActive] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const day = active === null ? null : data.days[active];

  // On narrow screens, start at the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  return (
    <figure>
      <figcaption>
        {day
          ? `${plural(day.count)} on ${format(day.date, { day: 'numeric', month: 'long', year: 'numeric' })}`
          : `${plural(total)} in the past year`}
      </figcaption>
      <div className="scroller" ref={scroller}>
        <div
          className="calendar"
          role="img"
          aria-label={`Calendar of ${plural(total)} on GitHub in the past year`}
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
          onPointerLeave={() => setActive(null)}
        >
          {months.map((m) => (
            <span key={m.date} style={{ gridRow: 1, gridColumn: `${m.week} / span 4` }}>
              {m.week <= weeks - 3 && format(m.date, { month: 'short' })}
            </span>
          ))}
          {data.days.map((d, i) => (
            <i
              key={d.date}
              data-level={d.level}
              style={{ gridRow: ((i + offset) % 7) + 2, gridColumn: Math.floor((i + offset) / 7) + 1 }}
              onPointerEnter={() => setActive(i)}
            />
          ))}
        </div>
      </div>
      <p className="scale" aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} data-level={l} />
        ))}
        More
      </p>
    </figure>
  );
}

export default function GitHubActivity() {
  return (
    <>
      <Calendar />
      <div className="code">
        <div>
          <h3>Featured repositories</h3>
          <ul className="repos">
            {data.repos.map((r) => (
              <li key={r.name}>
                <a href={r.url}>{r.name}</a>
                <p>{r.description}</p>
                <p className="meta">
                  {r.language}
                  {r.stars > 0 && `, ${r.stars} star${r.stars === 1 ? '' : 's'}`}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Public repositories by main language</h3>
          <ul className="bars">
            {data.languages.map((l) => (
              <li key={l.name}>
                <span>{l.name}</span>
                <span className="track">
                  <b style={{ width: `${(l.repos / mostRepos) * 100}%` }} />
                </span>
                <span>{l.repos}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
