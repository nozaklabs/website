import Image from "next/image";
import { COMPANY, LURNIALP } from "./company";

const eyebrow =
  "font-mono text-xs uppercase tracking-widest text-[var(--color-text-dim)] mb-3";
const h2 =
  "font-[family-name:var(--font-display)] text-3xl md:text-4xl font-medium tracking-tight";
const label =
  "block font-mono text-xs uppercase tracking-widest text-[var(--color-text-dim)] mb-2";
const field =
  "w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-accent)] focus:outline-none";
const link =
  "text-[var(--color-text-muted)] hover:text-[var(--color-accent)] underline underline-offset-4";

// Every lurniALP claim below is taken from lurnialp-web's
// app/(marketing)/i18n/marketing-copy.ts (EN). Do not add claims that are not
// there (no exam board names, no results promises, no vendor/model names).
const LURNI_FEATURES = [
  {
    title: "Diagnostic first",
    body: "Before any practice begins, a short diagnostic maps what a child already knows and where the real gaps are.",
  },
  {
    title: "Teach, then practise",
    body: "Every skill is taught before it is tested, then climbs its own difficulty ladder as the child masters it.",
  },
  {
    title: "Instant marking",
    body: "Answers are marked the second they are sent, and parents see the same progress on their dashboard in real time.",
  },
  {
    title: "Word Bank and vocabulary",
    body: "Children keep the words they meet in a dictionary of their own, explained at their level, and practise vocabulary pitched at their year.",
  },
  {
    title: "Timed, exam-style practice",
    body: "One clock for the whole set and free rein to revisit any answer: practice that feels like a real paper.",
  },
  {
    title: "Built for parents too",
    body: "A weekly view of the gaps, a report for each child, and consent a parent can withdraw at any time.",
  },
];

const LURNI_TRACKS = [
  { name: "Primary English", years: "Years 5–6" },
  { name: "Lower Secondary English", years: "Years 7–9" },
  { name: "High School ESL", years: "Year 10" },
];

const PARTNER_TRACKS = [
  {
    num: "01",
    title: "Schools and learning centres",
    body: "Interested in lurniALP for your students? Tell us about your school, your year groups and how you would like to use it, and we will talk through what is possible.",
  },
  {
    num: "02",
    title: "Educators and content experts",
    body: "We work with teachers and subject specialists on what children learn and how it is explained. If you teach, write or review English for this age group, we would like to hear from you.",
  },
  {
    num: "03",
    title: "Product, automation and AI builds",
    body: "The engineering behind lurniALP, available to your organisation: business and systems architecture, automation of manual operations, and production AI integration with hard spend caps and measurable output.",
  },
  {
    num: "04",
    title: "Training and workshops",
    body: "Practical training for teams adopting automation and AI tools in their daily work, built around the processes they already run.",
  },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <main id="top" className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* ============ HERO ============ */}
      <section className="relative border-b border-[var(--color-border)]">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] px-3 py-1 text-xs font-mono text-[var(--color-text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            Nozaklabs · Sheikh Zayed, Giza
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-5xl md:text-7xl font-medium tracking-tight leading-[1.05] mb-6">
            Learning products,
            <br />
            <span className="text-[var(--color-accent)]">engineered.</span>
          </h1>

          <p className="max-w-2xl text-lg md:text-xl text-[var(--color-text-muted)] leading-relaxed mb-10">
            Nozaklabs is the Egyptian company behind lurniALP, an
            English-learning platform for children. We also partner with
            schools, educators and organisations that need software,
            automation or AI built properly.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#lurnialp"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-black transition hover:bg-[var(--color-accent-dim)]"
            >
              Explore lurniALP
              <span aria-hidden>{"\u2192"}</span>
            </a>
            <a
              href="#partner"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-bg-elevated)]"
            >
              Work with us
            </a>
          </div>
        </div>
      </section>

      {/* ============ LURNIALP (product) ============ */}
      <section
        id="lurnialp"
        className="border-b border-[var(--color-border)] bg-[var(--color-lapis-950)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-lapis-mid)] mb-6">
            Our product
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-start">
            <div>
              <Image
                src="/lurnialp/lurni-logo-2026-night.svg"
                alt="lurniALP"
                width={296}
                height={89}
                className="mb-8 h-auto w-[220px] md:w-[296px]"
                priority
              />
              <h2 className={`${h2} text-[var(--color-lapis-hi)] mb-6`}>
                Know exactly what your child needs to{" "}
                <span className="text-[var(--color-gold)]">learn.</span>
              </h2>
              <p className="text-lg text-[var(--color-lapis-mid)] leading-relaxed mb-8">
                lurniALP is an English-learning platform for children in Years
                5 to 10. It starts with a diagnostic, then builds a monthly
                skills programme around it: a taught explanation before every
                practice, and practice that adapts as each child masters each
                skill.
              </p>

              <ul className="flex flex-wrap gap-2 mb-10" aria-label="Programmes">
                {LURNI_TRACKS.map((t) => (
                  <li
                    key={t.name}
                    className="rounded-full border border-[var(--color-lapis-line)] px-3 py-1 text-xs font-mono text-[var(--color-lapis-mid)]"
                  >
                    {t.name} · {t.years}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={LURNIALP.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--color-gold)] px-5 py-3 text-sm font-medium text-[var(--color-lapis-950)] transition hover:brightness-95"
                >
                  Visit lurnialp.com
                  <span aria-hidden>{"\u2192"}</span>
                </a>
                <p className="text-xs font-mono text-[var(--color-lapis-mid)]">
                  Parents with a question:{" "}
                  <a
                    href={`mailto:${LURNIALP.supportEmail}`}
                    className="underline underline-offset-4 hover:text-[var(--color-gold)]"
                  >
                    {LURNIALP.supportEmail}
                  </a>
                </p>
              </div>
            </div>

            {/* Buddies */}
            <figure className="rounded-2xl border border-[var(--color-lapis-line)] bg-[var(--color-lapis-900)] p-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    src: "/lurnialp/fen.webp",
                    name: "Fen",
                    line: "Calm and clever. Notices the little wins.",
                    alt: "Fen, a navy fennec fox",
                  },
                  {
                    src: "/lurnialp/miu.webp",
                    name: "Miu",
                    line: "Quick and warm. Always glad when you show up.",
                    alt: "Miu, a grey kitten",
                  },
                ].map((b) => (
                  <div key={b.name} className="text-center">
                    <div className="rounded-xl bg-[var(--color-paper)] p-3 mb-3">
                      <Image
                        src={b.src}
                        alt={b.alt}
                        width={350}
                        height={480}
                        className="mx-auto h-auto w-full max-w-[150px]"
                      />
                    </div>
                    <p className="font-[family-name:var(--font-display)] text-lg text-[var(--color-lapis-hi)]">
                      {b.name}
                    </p>
                    <p className="text-xs text-[var(--color-lapis-mid)] leading-relaxed">
                      {b.line}
                    </p>
                  </div>
                ))}
              </div>
              <figcaption className="mt-5 text-xs text-[var(--color-lapis-mid)] text-center">
                Every child picks a buddy at first login, and can change any
                time.
              </figcaption>
            </figure>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-lapis-line)] border border-[var(--color-lapis-line)]">
            {LURNI_FEATURES.map((f) => (
              <div key={f.title} className="bg-[var(--color-lapis-950)] p-7">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-lapis-hi)] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-[var(--color-lapis-mid)] leading-relaxed">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WORK WITH US ============ */}
      <section id="partner" className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mb-16 max-w-2xl">
            <p className={eyebrow}>Work with us</p>
            <h2 className={`${h2} mb-4`}>Ways to work with Nozaklabs.</h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              We build and run our own product, so we know what it takes to
              ship something people use every day. These are the
              collaborations we are open to.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)]">
            {PARTNER_TRACKS.map((item) => (
              <div
                key={item.num}
                className="bg-[var(--color-bg)] p-8 transition hover:bg-[var(--color-bg-elevated)]"
              >
                <p className="font-mono text-xs text-[var(--color-accent)] mb-4">
                  {item.num}
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-medium mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-black transition hover:bg-[var(--color-accent-dim)]"
          >
            Start a conversation
            <span aria-hidden>{"\u2192"}</span>
          </a>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section id="work" className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mb-16">
            <p className={eyebrow}>Selected work</p>
            <h2 className={h2}>What shipped looks like.</h2>
          </div>

          <CaseStudy
            meta={[
              ["Domain", "Operations · Publishing"],
              ["Timeline", "3 days to first version"],
              ["Stack", "Python · Pandas · Streamlit"],
            ]}
            title="Cost Estimation Dashboard"
            body="Replaced a six-person, two-month manual estimation process at a major Egyptian publishing group with a single tool driven by anyone on the team. Three days to the first working version, plus two days of team training."
            stats={[
              ["People on the process", "6 \u2192 1"],
              ["Cycle time", "2 mo \u2192 minutes"],
              ["Build time", "3 days"],
            ]}
            note={<>Client name withheld under NDA. Additional case studies on request.</>}
          />

          <div className="mt-6">
            <CaseStudy
              meta={[
                ["Domain", "Developer Tooling · AI"],
                ["Cadence", "Ongoing · 2\u00d7 / week"],
                ["Stack", "Python · Haiku 4.5 · GitHub Actions · Notion"],
              ]}
              title="AI Agent Radar"
              body="An autonomous intelligence layer that monitors seven tech sources twice weekly: Hacker News, Product Hunt, GitHub Trending, TLDR AI, Ben's Bites, Reddit and the Pega Community. Claude Haiku scores each item against active project context and delivers a ranked digest to Notion and GitHub. No manual filtering, just signal."
              stats={[
                ["Sources monitored", "7"],
                ["Items scored / run", "45+"],
                ["API cost", "~$1 / mo"],
              ]}
              note={
                <>
                  Open source ·{" "}
                  <a
                    href="https://github.com/nozaklabs/ai-radar-agent"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    github.com/nozaklabs/ai-radar-agent
                  </a>
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* ============ COMPANY ============ */}
      <section id="company" className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className={eyebrow}>The company</p>
            <h2 className={`${h2} mb-4`}>A registered Egyptian company.</h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Nozaklabs LLC was founded in 2026 in Giza and is managed by Noha
              Zakaria and Mohamed (Zak) Zakaria. We design, build and run
              lurniALP ourselves, and take on a small number of partner
              projects alongside it.
            </p>
          </div>
          <dl className="border border-[var(--color-border)] divide-y divide-[var(--color-border)] text-sm">
            {[
              ["Legal name", COMPANY.legalNameEn],
              ["Arabic legal name", COMPANY.legalNameAr],
              ["Tax registration no.", COMPANY.taxRegistrationNo],
              ["Registered address", COMPANY.addressEn],
              ["Product", "lurniALP, a product of Nozaklabs"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 p-4">
                <dt className="font-mono text-xs text-[var(--color-text-dim)]">{k}</dt>
                <dd
                  className="text-[var(--color-text)]"
                  {...(k === "Arabic legal name" ? { lang: "ar", dir: "rtl" } : {})}
                >
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <div className="mb-12">
            <p className={eyebrow}>Contact</p>
            <h2 className={`${h2} mb-4`}>Start a conversation.</h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Tell us who you are and what you have in mind. A school, a
              course, a system that needs building: we read every message.
            </p>
          </div>

          <form
            action="https://formspree.io/f/mlgvwzow"
            method="POST"
            className="space-y-5"
          >
            <input type="hidden" name="_subject" value="nozaklabs.com enquiry" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className={label}>
                  Name
                </label>
                <input type="text" id="name" name="name" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="email" className={label}>
                  Email
                </label>
                <input type="email" id="email" name="email" required autoComplete="email" className={field} />
              </div>
            </div>

            <div>
              <label htmlFor="organisation" className={label}>
                Organisation
              </label>
              <input
                type="text"
                id="organisation"
                name="organisation"
                autoComplete="organization"
                placeholder="School, company or independent"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="interest" className={label}>
                What brings you here?
              </label>
              <select id="interest" name="interest" required className={field}>
                <option value="">Select one</option>
                <option value="lurnialp-school">lurniALP for a school or learning centre</option>
                <option value="content">Content or curriculum collaboration</option>
                <option value="build">Software, automation or AI build</option>
                <option value="training">Training or a workshop</option>
                <option value="other">Something else</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="budget" className={label}>
                  Budget range (optional)
                </label>
                <select id="budget" name="budget" className={field}>
                  <option value="">Prefer not to say</option>
                  <option value="under-2k">Under $2k</option>
                  <option value="2k-10k">$2k–$10k</option>
                  <option value="10k-25k">$10k–$25k</option>
                  <option value="25k-plus">$25k+</option>
                  <option value="exploratory">Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="timeline" className={label}>
                  Timeline (optional)
                </label>
                <select id="timeline" name="timeline" className={field}>
                  <option value="">No timeline yet</option>
                  <option value="this-month">This month</option>
                  <option value="1-2-months">Next 1–2 months</option>
                  <option value="this-quarter">This quarter</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className={label}>
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Who you are, what you have in mind, and what success would look like."
                className={`${field} resize-none`}
              />
            </div>

            {/* Honeypot: bots fill this, humans never see it. Formspree discards submissions where _gotcha is populated. */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-black transition hover:bg-[var(--color-accent-dim)]"
            >
              Send message
              <span aria-hidden>{"\u2192"}</span>
            </button>
          </form>

          <p className="mt-8 text-xs text-[var(--color-text-dim)] font-mono">
            We reply within 48 hours on working days, Sunday to Thursday, Cairo
            time.
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-dim)] font-mono">
            Or email directly:{" "}
            <a href={`mailto:${COMPANY.email}`} className={link}>
              {COMPANY.email}
            </a>
          </p>
          <p className="mt-3 text-xs text-[var(--color-text-dim)] font-mono">
            A question about a child&apos;s lurniALP account?{" "}
            <a href={`mailto:${LURNIALP.supportEmail}`} className={link}>
              {LURNIALP.supportEmail}
            </a>
          </p>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer>
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="font-mono text-xs text-[var(--color-text-dim)] space-y-1.5">
            <p className="flex items-center gap-3 text-[var(--color-text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {COMPANY.legalNameEn}
            </p>
            <p lang="ar" dir="rtl" className="text-left">
              {COMPANY.legalNameAr}
            </p>
            <p>Tax Registration No. {COMPANY.taxRegistrationNo}</p>
            <p>{COMPANY.addressEn}</p>
            <p>
              © {year} {COMPANY.name}. All rights reserved. lurniALP is a
              product of {COMPANY.name}.
            </p>
          </div>
          <div className="flex gap-6 font-mono text-xs text-[var(--color-text-dim)]">
            {[
              { label: "lurniALP", href: LURNIALP.url, aria: "lurniALP website" },
              { label: "GitHub", href: "https://github.com/nozaklabs", aria: "Nozaklabs on GitHub" },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/company/nozaklabs/",
                aria: "Nozaklabs on LinkedIn",
              },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.aria}
                className="hover:text-[var(--color-text-muted)] transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

function CaseStudy({
  meta,
  title,
  body,
  stats,
  note,
}: {
  meta: [string, string][];
  title: string;
  body: string;
  stats: [string, string][];
  note: React.ReactNode;
}) {
  return (
    <div className="border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[var(--color-border)] divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)]">
        {meta.map(([k, v]) => (
          <div key={k} className="p-6">
            <p className="font-mono text-xs text-[var(--color-text-dim)] mb-2">{k}</p>
            <p className={`text-sm ${k === "Stack" ? "font-mono" : ""}`}>{v}</p>
          </div>
        ))}
      </div>

      <div className="p-8 md:p-10">
        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-medium mb-4">
          {title}
        </h3>
        <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">{body}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--color-border)] border border-[var(--color-border)]">
          {stats.map(([k, v]) => (
            <div key={k} className="bg-[var(--color-bg)] p-5">
              <p className="font-mono text-xs text-[var(--color-text-dim)] mb-1">{k}</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-accent)]">
                {v}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-[var(--color-text-dim)] font-mono">{note}</p>
      </div>
    </div>
  );
}
