import type { ReactNode } from 'react';
import GitHubActivity from './GitHubActivity';
import LondonScene from './LondonScene';
import {
  awards,
  citations,
  education,
  industry,
  interests,
  profile,
  projects,
  publications,
  research,
  service,
  underReview,
  type Entry,
  type Link,
} from './content';

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

const nav = [
  ['about', 'About'],
  ['publications', 'Publications'],
  ['research', 'Research'],
  ['industry', 'Industry'],
  ['education', 'Education'],
  ['projects', 'Projects'],
  ['awards', 'Awards'],
  ['service', 'Service'],
  ['github', 'GitHub'],
];

function Links({ links }: { links?: Link[] }) {
  if (!links?.length) return null;
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.url} href={l.url}>
          {l.label}
        </a>
      ))}
    </p>
  );
}

function Authors({ names }: { names: string }) {
  const [before, after] = names.split('Shayan Bali');
  return (
    <p className="authors">
      {before}
      <strong>Shayan Bali</strong>
      {after}
    </p>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function Entries({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((e) => (
        <article className="row" key={e.title + e.dates}>
          <p className="when">{e.dates}</p>
          <div>
            <h3>{e.title}</h3>
            {e.org && (
              <p className="org">
                {e.url ? <a href={e.url}>{e.org}</a> : e.org}
                {e.place && `, ${e.place}`}
              </p>
            )}
            {e.supervisor && (
              <p className="org">
                Supervisor: <a href={e.supervisor.url}>{e.supervisor.label}</a>
              </p>
            )}
            {e.points.length === 1 && <p>{e.points[0]}</p>}
            {e.points.length > 1 && (
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <Links links={e.links} />
          </div>
        </article>
      ))}
    </>
  );
}

export default function App() {
  const groups = [
    { label: 'First or co-first author', items: publications.filter((p) => p.lead) },
    { label: 'Other selected', items: publications.filter((p) => !p.lead) },
  ];

  return (
    <>
      <div className="page">
        <header>
          <img src={asset(profile.photo)} alt="Portrait of Shayan Bali" />
          <div>
            <h1>{profile.name}</h1>
            <p>
              {profile.role}
              <br />
              <a href={profile.affiliation.url}>{profile.affiliation.label}</a>
              <br />
              {profile.location}
            </p>
          </div>
          <ul className="contact">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={asset(profile.cv)}>Curriculum vitae (PDF)</a>
            </li>
            {profile.links.map((l) => (
              <li key={l.url}>
                <a href={l.url}>{l.label}</a>
              </li>
            ))}
          </ul>
        </header>

        <div className="content">
          <nav aria-label="Sections">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <main>
            <Section id="about" title="About">
              <p>
                I am an Applied AI Research Scientist Intern at Thomson Reuters, where I work on automated prompt refinement,
                memory-augmented LLMs and agentic evaluation of legal AI. I also co-founded{' '}
                <a href="https://yoyo-research-group.github.io/index.html">YoYo Research Group</a>, an independent group
                studying bias, fairness and evaluation in language, multimodal and speech models.
              </p>
              <p>
                I hold an M.Sc. in Advanced Computing with Distinction from King’s College London and a B.Sc. in Computer
                Engineering from Amirkabir University of Technology. Much of my research builds datasets and benchmarks
                for Persian and other under-represented languages.
              </p>
              <p>
                Feel free to reach out at <a href={`mailto:${profile.email}`}>{profile.email}</a> about research, collaborations
                or opportunities.
              </p>
              <h3>Research interests</h3>
              <ul className="interests">
                {interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Section>

            <Section id="publications" title="Publications">
              <p className="hint">
                {citations.summary}. * marks equal contribution.
              </p>
              <Links links={citations.links} />
              {groups.map((group) => (
                <div className="row" key={group.label}>
                  <p className="when">{group.label}</p>
                  <ol>
                    {group.items.map((p) => (
                        <li key={p.title}>
                          <h3>{p.title}</h3>
                          <Authors names={p.authors} />
                          <p className="venue">
                            <em>{p.venue}</em>
                            {p.note && <strong> ({p.note})</strong>}
                          </p>
                          <Links links={p.links} />
                        </li>
                      ))}
                  </ol>
                </div>
              ))}
              <div className="row">
                <p className="when">Under review</p>
                <ol>
                  {underReview.map((p) => (
                    <li key={p.title}>
                      <h3>{p.title}</h3>
                      <p className="venue">{p.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            <Section id="research" title="Research experience">
              <Entries items={research} />
            </Section>
            <Section id="industry" title="Industry experience">
              <Entries items={industry} />
            </Section>
            <Section id="education" title="Education">
              <Entries items={education} />
            </Section>
            <Section id="projects" title="Selected projects">
              <Entries items={projects} />
            </Section>
            <Section id="awards" title="Awards and distinctions">
              <Entries items={awards} />
            </Section>
            <Section id="service" title="Service, teaching and outreach">
              <Entries items={service} />
            </Section>
            <Section id="github" title="GitHub activity">
              <GitHubActivity />
            </Section>
          </main>

          <footer>Last updated December 2026</footer>
        </div>
      </div>
      <LondonScene />
    </>
  );
}
