import CoverSlot from "./components/CoverSlot";
import Nav from "./components/Nav";
import ScrollReveal from "./components/ScrollReveal";

const projects = [
  {
    num: "001",
    year: "2026",
    tag: "Frontend · Motion",
    name: "Bloom",
    blurb:
      "A landing page and interactive showcase for a playful daily-habits app, with scroll-driven animation and a drag-and-drop routine sandbox.",
    role: "Frontend",
    chips: ["Next.js", "GSAP", "Lenis"],
    href: "https://readytbloom.netlify.app/",
    cover: "/images/bloom-cover.webp",
  },
  {
    num: "002",
    year: "2026",
    tag: "Full-stack · Generative AI",
    name: "genui",
    blurb:
      "Describe an interface and watch it become a working UI. A free LLM returns a validated JSON component tree that Next.js renders with safe, allow-listed components, with streaming chat, save and share links, and HTML export.",
    role: "Full-stack · AI",
    chips: ["Next.js", "FastAPI", "Gemini"],
    href: "https://genui-red-beta.vercel.app/",
    // Add public/images/genui-cover.webp, then uncomment:
    // cover: "/images/genui-cover.webp",
  },
  // Rizq is hidden for now. Uncomment this block (and renumber) to show it again.
  // {
  //   num: "002",
  //   year: "2026",
  //   tag: "Full-stack · Fintech",
  //   name: "Rizq",
  //   blurb:
  //     "A mindful-money app that tracks income, savings and zakat. Live gold and silver nisab, automatic zakat-year tracking, monthly PDF reports and push reminders from a background worker.",
  //   role: "Full-stack",
  //   chips: ["Next.js", "FastAPI", "Celery"],
  //   // Replace with your real Netlify URL after deploying (see DEPLOY.md in the rizq repo).
  //   href: "https://rizq.netlify.app",
  //   cover: "/images/rizq-cover.webp",
  // },
  {
    num: "003",
    year: "2026",
    tag: "Testing · CI/CD",
    name: "E2E Framework",
    blurb:
      "A Playwright framework with self-provisioned, isolated test data and token-based CI auth, sharded across browsers in Azure DevOps.",
    role: "Architecture · Quality",
    chips: ["Playwright", "Azure DevOps", "TypeScript"],
  },
  {
    num: "004",
    year: "2026",
    tag: "AI Workflows · DX",
    name: "AI Dev Loop",
    blurb:
      "A Claude hooks, commands and skills workflow chaining UI/UX generation to full-stack code and tests, cutting delivery from ~4 hours to ~30 minutes.",
    role: "Design · Tooling",
    chips: ["Claude", "Next.js", "FastAPI"],
  },
];

const aboutNow = [
  ["Based in", "Karachi, Pakistan"],
  ["Currently", "Software Engineer II @ Data Science Dojo"],
  ["Focus", "Full-stack · RAG · Quality"],
  ["Tooling", "TypeScript · Python · Azure"],
  ["Education", "B.E. CISE, NED University · GPA 3.93"],
  ["Certified", "AZ-900 · Claude Code in Action"],
];

const stack = [
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "FastAPI",
  "Celery",
  "Redis",
  "PostgreSQL",
  "Azure DevOps",
  "Playwright",
  "Tailwind CSS",
  "Claude",
];

const experience = [
  {
    years: "Jan 2026 – Now",
    role: "Software Engineer II",
    at: "@ Data Science Dojo",
    current: true,
    desc: "Architecting the RAG indexing pipeline, real-time AI voice calling and the team's Playwright E2E standard, plus a Claude-driven dev loop that took implementation from ~4 hours to ~30 minutes.",
    tags: ["FastAPI", "Celery", "Playwright"],
  },
  {
    years: "Jan 2025 – Dec 2025",
    role: "Software Engineer I",
    at: "@ Data Science Dojo",
    desc: "Shipped SSO, OIDC and OAuth 2.0 auth on FastAPI, lifted accessibility from 80% to 98% (WCAG 2.1 AA), enforced an 80% coverage gate on 25-30 PRs a week and centralized frontend state with React Query and Redux.",
    tags: ["OAuth 2.0", "React Query", "Redux"],
  },
  {
    years: "Jul 2023 – Dec 2024",
    role: "Associate Software Engineer",
    at: "@ Data Science Dojo",
    desc: "Led the React to Next.js migration, rolled out PostHog and Sentry across 3 production projects and built a 13-component library used on about 8 pages.",
    tags: ["Next.js", "Sentry", "PostHog"],
  },
  {
    years: "Education",
    role: "B.E. Computer & Information Systems",
    at: "@ NED University",
    desc: "Bachelor of Engineering at NED University of Engineering and Technology. GPA 3.93 / 4.00.",
    tags: [],
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/kyumna" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yumnah/" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollReveal />

      <main id="top">
        {/* HERO */}
        <header className="hero wrap" data-screen-label="Hero">
          <div className="hero-status fade-up">
            <span className="pulse" />
            <span className="mono">Software Engineer at Data Science Dojo</span>
          </div>
          <h1>
            <span className="ln">
              <span>Full-stack</span>
            </span>
            <span className="ln">
              <span>engineer building</span>
            </span>
            <span className="ln">
              <span>
                systems that <em>scale</em>.
              </span>
            </span>
          </h1>
          <div className="hero-foot fade-up">
            <p>
              I&apos;m <strong>Yumna Khan</strong>, a software engineer with 3+
              years shipping production systems end to end, from React and
              Next.js interfaces to FastAPI services, async pipelines and
              Azure infrastructure.
            </p>
            <div className="scroll-hint">
              <span className="mono">Scroll</span>
              <span className="bar" />
            </div>
          </div>
        </header>

        {/* WORK */}
        <section className="section wrap" id="work" data-screen-label="Selected Work">
          <div className="sec-head reveal">
            <h2>Selected Work</h2>
            <span className="idx">01 / Projects</span>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <a
                className="project reveal"
                href={p.href ?? "#"}
                key={p.num}
                {...(p.href
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <div className="project-media">
                  <span className="corner">{p.year}</span>
                  <CoverSlot
                    src={p.cover}
                    placeholder={`Drop ${p.name} cover`}
                  />
                </div>
                <div className="project-body">
                  <div className="ptop">
                    <span className="num">{p.num}</span>
                    <span className="rule" />
                    <span className="tag">{p.tag}</span>
                  </div>
                  <h3>
                    {p.name} <span className="arrow">↗</span>
                  </h3>
                  <p className="blurb">{p.blurb}</p>
                  <p className="role">{p.role}</p>
                  <div className="chips">
                    {p.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="section wrap" id="about" data-screen-label="About">
          <div className="sec-head reveal">
            <h2>About</h2>
            <span className="idx">02 / Profile</span>
          </div>
          <div className="about-grid">
            <div className="portrait cutout reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/portrait.webp"
                alt="Illustrated portrait of Yumna Khan"
                width={948}
                height={1536}
                loading="lazy"
              />
            </div>
            <div className="about-body">
              <div className="reveal">
                <p>
                  Three years of turning product ideas into systems that actually run
                  in <span className="hl">production</span>, from the React
                  interface to the async pipeline behind it, with an eye on
                  scalability, observability and security.
                </p>
                <p>
                  I care about the quality bar around the code: accessibility audits,
                  coverage gates, end-to-end tests and the monitoring that tells
                  you when something breaks.
                </p>
              </div>
              <div className="about-now reveal">
                {aboutNow.map(([k, v]) => (
                  <div className="item" key={k}>
                    <span className="k mono">{k}</span>
                    <span className="val">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STACK MARQUEE */}
        <div className="marquee reveal" aria-hidden="true">
          <div className="track" id="track">
            {[...stack, ...stack].map((s, i) => (
              <span className="item" key={i}>
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* EXPERIENCE */}
        <section className="section wrap" id="experience" data-screen-label="Experience">
          <div className="sec-head reveal">
            <h2>Experience</h2>
            <span className="idx">03 / Timeline</span>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className={`exp-item${e.current ? " current" : ""} reveal`} key={e.years}>
                <span className="node" />
                <div className="exp-head">
                  <span className="yr">{e.years}</span>
                  {e.current && <span className="badge">Current</span>}
                </div>
                <span className="role">
                  {e.role} <span className="at">{e.at}</span>
                </span>
                <p className="desc">{e.desc}</p>
                {e.tags.length > 0 && (
                  <div className="etags">
                    {e.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact wrap" id="contact" data-screen-label="Contact">
          <span className="mono reveal">Let&apos;s build something</span>
          <a className="big reveal" href="mailto:kyumna14@gmail.com">
            kyumna14@gmail.com
          </a>
          <div className="socials reveal">
            {socials.map((s) => (
              <a
                href={s.href}
                key={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span className="mono">© 2026 Yumna Khan</span>
          <span className="mono">Karachi, Pakistan</span>
        </footer>
      </main>
    </>
  );
}
