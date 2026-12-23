import { domains, jobs, note, profile, projects, skills, venture } from "./content";
import { SiteHeader } from "./components/SiteHeader";
import { Experience, type RoleEntry } from "./components/Experience";
import { CopyEmail } from "./components/CopyEmail";
import { ArrowUpRight } from "./components/Icons";

function Out({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
      {external && <ArrowUpRight />}
    </a>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/\W+/g, "-");
const bareUrl = (href: string) => href.replace(/^https:\/\/(www\.)?|\/$/g, "");

const kaliberRole: RoleEntry = {
  id: "kaliber",
  company: venture.name,
  start: venture.start,
  end: "Now",
  content: (
    <>
      <header className="role-head">
        <h3>
          {venture.name}
          <span className="role-title">{venture.role}</span>
        </h3>
        <p className="role-meta">
          <span className="kal-kind">{venture.kind}</span>
          <span className="num">{venture.start} – Present</span>
          <span>Ahmedabad, India</span>
          <Out href={venture.href}>{bareUrl(venture.href)}</Out>
          <Out href={venture.x}>{venture.handle}</Out>
        </p>
      </header>
      <p className="kaliber-one">{venture.oneLiner}</p>
      <h4 className="mini-head">Built so far</h4>
      <ul className="points kal-points">
        {venture.built.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className="kal-next">
        <span className="kal-next-label">Next</span>
        {venture.next}
      </p>
    </>
  ),
};

const roles: RoleEntry[] = [
  kaliberRole,
  ...jobs.map((j) => ({
    id: slug(j.company),
    company: j.company,
    start: j.start,
    end: j.end,
    content: (
      <>
        <header className="role-head">
          <h3>
            {j.company}
            <span className="role-title">{j.title}</span>
          </h3>
          <p className="role-meta">
            <span className="num">
              {j.start} – {j.end}
            </span>
            <span>{j.location}</span>
            <Out href={j.href}>{bareUrl(j.href)}</Out>
          </p>
          <p className="role-about">{j.about}</p>
        </header>
        <ul className="points">
          {j.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </>
    ),
  })),
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="page">
        <section className="hero" aria-label="Introduction">
          <h1 className="hero-title">
            <span className="hero-hi">Hi, I&rsquo;m Fenil Shah, a full-stack developer.</span>
            <span className="hero-tag">{profile.tagline}</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <ul className="links">
            {profile.links.map((l) => (
              <li key={l.label}>
                <Out href={l.href}>{l.label}</Out>
              </li>
            ))}
          </ul>
          <p className="note" aria-label={`${note.label} ${note.lines.join(" ")}`}>
            <span className="note-label" aria-hidden="true">
              {note.label}
            </span>
            <span className="note-line" aria-hidden="true">
              building{" "}
              <span className="note-hl">
                Kaliber
                <svg viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M2 8 C 25 3, 55 11, 98 4" />
                </svg>
              </span>{" "}
              from 0 to 1,
            </span>
            {note.lines.slice(1).map((l) => (
              <span key={l} className="note-line" aria-hidden="true">
                {l}
              </span>
            ))}
          </p>
        </section>

        <section className="block block-exp" id="sec-work" aria-labelledby="work">
          <h2 id="work">Experience</h2>
          <div className="block-body">
            <Experience roles={roles} />
          </div>
        </section>

        <section className="block" id="sec-domains" aria-labelledby="domains">
          <h2 id="domains">Domains</h2>
          <div className="block-body">
            <dl className="domains">
              {domains.map((g) => (
                <div key={g.group}>
                  <dt>{g.group}</dt>
                  <dd>
                    <ul>
                      {g.items.map((d) => (
                        <li key={d.name} title={`${d.text} (${d.where})`}>
                          {d.name}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="block" id="sec-projects" aria-labelledby="projects">
          <h2 id="projects">Side projects</h2>
          <ul className="block-body projects">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noreferrer" className="project">
                  <span className="project-name">{p.name}</span>
                  <span className="project-desc">
                    {p.description}
                    <span className="project-shows">{p.shows}</span>
                  </span>
                  <span className="project-url num">
                    Live demo · {p.display}
                    <ArrowUpRight />
                  </span>
                </a>
                {p.repo && (
                  <Out href={p.repo} className="project-repo">
                    Source code
                  </Out>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="block" id="sec-skills" aria-labelledby="skills">
          <h2 id="skills">Toolkit</h2>
          <dl className="block-body skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="foot" id="sec-contact">
          <p className="foot-line">Building something new?</p>
          <p className="foot-big">Let&rsquo;s talk.</p>
          <div className="foot-actions">
            <CopyEmail email={profile.email} />
            <Out href="https://linkedin.com/in/fenil-shah-928609171">LinkedIn</Out>
            <Out href="https://github.com/fenil233">GitHub</Out>
            {/* Hidden for now: <Out href="/fenil-shah-resume.pdf">Resume (PDF)</Out> */}
          </div>
          <p className="foot-small">© 2026 Fenil Shah</p>
        </footer>
      </main>
    </>
  );
}
