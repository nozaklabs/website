import Image from "next/image";
import Link from "next/link";
import { COMPANY, CONTACT_FORM_ENDPOINT, LURNIALP } from "./company";
import Fold from "./components/Fold";

// Home is about Nozaklabs only. lurniALP has its own page (/lurnialp) and
// appears here as one card in "Our products", in its own colours.

const STATIONS = [
  {
    title: "Design",
    body: "Product and systems design.",
    art: (
      <>
        <rect className="dd" x="24" y="24" width="72" height="72" />
        <path className="d" pathLength={1} d="M24 24H96V96H24ZM24 96L96 24M60 12V108M12 60H108" />
        <circle className="d" pathLength={1} cx="60" cy="60" r="36" />
      </>
    ),
  },
  {
    title: "Build",
    body: "Automation of manual operations, and AI features built with hard spend caps and measurable output.",
    art: (
      <>
        <rect className="dd" x="24" y="24" width="72" height="72" />
        <rect className="m" x="26" y="26" width="32" height="32" />
        <rect className="m b" x="62" y="26" width="32" height="32" />
        <rect className="m b" x="26" y="62" width="32" height="32" />
        <rect className="m" x="62" y="62" width="32" height="32" />
        <path className="d" pathLength={1} d="M12 60H108M60 12V108" />
      </>
    ),
  },
  {
    title: "Run",
    body: "We build and run our own product, so we know what it takes to ship something people use every day.",
    art: (
      <>
        <circle className="ring" cx="60" cy="60" r="50" />
        <circle className="ring r2" cx="60" cy="60" r="50" />
        <circle className="d" pathLength={1} cx="60" cy="60" r="30" />
        <circle className="core" cx="60" cy="60" r="10" />
      </>
    ),
  },
];

const PARTNER_TRACKS = [
  {
    title: "Schools and learning centres",
    body: "Interested in lurniALP for your students? Tell us about your school, your year groups and how you would like to use it, and we will talk through what is possible.",
    icon: "M6 42H42M10 42V20M38 42V20M6 20L24 8L42 20ZM18 42V28H30V42",
  },
  {
    title: "Educators and content experts",
    body: "We work with teachers and subject specialists on what children learn and how it is explained. If you teach, write or review English for this age group, we would like to hear from you.",
    icon: "M24 14C19 10 11 10 6 12V38C11 36 19 36 24 40C29 36 37 36 42 38V12C37 10 29 10 24 14ZM24 14V40",
  },
  {
    title: "Product, automation and AI builds",
    body: "The engineering that builds and runs lurniALP, available to your organisation: product and systems design, automation of manual operations, and AI features built with hard spend caps and measurable output.",
    icon: "M16 10L6 24L16 38M32 10L42 24L32 38M28 8L20 40",
  },
  {
    title: "Training and workshops",
    body: "Practical training for teams adopting automation and AI tools in their daily work, built around the processes they already run.",
    icon: "M6 8H42V30H6ZM24 30V40M16 42L24 34L32 42M12 22L20 16L26 20L36 12",
  },
];

function SheetHead({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <div className="sec-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="plot" data-rv="">
        {title}
      </h2>
      {lede && <p className="lede">{lede}</p>}
      <span className="dimline" data-scrub="">
        <i />
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      {/* Construction marks that drift behind the sheets */}
      <span className="px" style={{ right: -90, top: 520 }} data-speed=".22"><i /></span>
      <span className="px sq" style={{ left: -120, top: 1500 }} data-speed="-.16"><i /></span>
      <span className="px" style={{ right: -140, top: 2700, width: 360, height: 360 }} data-speed=".28"><i /></span>
      <span className="px sq" style={{ left: -80, top: 3900, width: 200, height: 200 }} data-speed="-.2"><i /></span>

      {/* ============ HERO ============ */}
      <section className="hero sec-watch" id="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="tabline">{COMPANY.legalNameEn} / Sheet 1 of 6</p>
            <h1 className="plot">Learning products, engineered.</h1>
            <p className="lede">
              Nozaklabs designs, builds and runs learning products, and partners with schools, educators and
              organisations that need software, automation or AI built properly.
            </p>
            <div className="btns">
              <a className="btn btn-1" href="#products">Our products</a>
              <a className="btn btn-2" href="#partner">Work with us</a>
            </div>
          </div>
          <div className="hero-fig" id="heroFig">
            <Fold
              id="hero"
              pad={36}
              guides
              light
              turn
              label="Construction drawing of the Nozaklabs mark: one strip folded twice"
            />
            <p className="figcap">Fig. 1  One strip, two folds. N turns to Z.</p>
          </div>
        </div>
      </section>

      {/* ============ HOW WE WORK ============ */}
      <section className="sec sec-watch" id="how">
        <div className="wrap">
          <div className="sheet" data-rv="" data-sheet="2 of 6" data-name="How we work">
            <SheetHead eyebrow="How we work" title="We design it, build it and run it ourselves." />
            <div className="stations">
              <span className="pipe" data-scrub="through"><i /></span>
              {STATIONS.map((s) => (
                <div className="station" data-scrub="" key={s.title}>
                  <svg viewBox="0 0 120 120" aria-hidden="true">{s.art}</svg>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ OUR PRODUCTS ============ */}
      <section className="sec sec-watch" id="products">
        <div className="wrap">
          <div className="sheet" data-rv="" data-sheet="3 of 6" data-name="Our products">
            <SheetHead eyebrow="Our products" title="lurniALP is our first product." />
            <div className="prod">
              <Link className="pcard" href="/lurnialp">
                <span className="tw" style={{ right: "14%", top: "18%" }} />
                <span className="tw" style={{ right: "30%", top: "34%", animationDelay: "1.1s" }} />
                <span className="tw" style={{ right: "8%", top: "52%", animationDelay: "2s" }} />
                <span className="tw" style={{ right: "42%", top: "12%", animationDelay: ".6s" }} />
                <Image src="/lurnialp/lurni-logo-2026-night.svg" alt="lurniALP" width={296} height={89} />
                <p>lurniALP starts with a diagnostic, then builds a monthly skills programme around it.</p>
                <span className="go">Open the lurniALP page<i /></span>
              </Link>
              <div className="pnext">
                <svg aria-hidden="true">
                  <rect x="1" y="1" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} />
                </svg>
                More subjects coming.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WORK WITH US ============ */}
      <section className="sec sec-watch" id="partner">
        <div className="wrap">
          <div className="sheet" data-rv="" data-sheet="4 of 6" data-name="Work with us">
            <SheetHead
              eyebrow="Work with us"
              title="Ways to work with Nozaklabs."
              lede="These are the collaborations we are open to."
            />
            <div className="tracks">
              {PARTNER_TRACKS.map((t) => (
                <article data-scrub="" key={t.title}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path pathLength={1} d={t.icon} />
                  </svg>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </article>
              ))}
            </div>
            <div className="btns after">
              <a className="btn btn-1" href="#contact">Start a conversation</a>
              <p className="small">
                Partnerships, schools and educators:{" "}
                <a href={`mailto:${COMPANY.partnersEmail}`}>{COMPANY.partnersEmail}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COMPANY ============ */}
      <section className="sec sec-watch" id="company">
        <div className="wrap">
          <div className="sheet co" data-rv="" data-sheet="5 of 6" data-name="The company">
            <SheetHead
              eyebrow="The company"
              title="A registered company."
              lede="Nozaklabs LLC was founded in 2026. lurniALP is our first product: we design it, build it and run it ourselves, and we are open to working with partners who share that standard."
            />
            <dl className="facts">
              <div><dt>Legal name</dt><dd>{COMPANY.legalNameEn}</dd></div>
              <div><dt>Tax registration no.</dt><dd>{COMPANY.taxRegistrationNo}</dd></div>
              <div><dt>Product</dt><dd>lurniALP, a product of Nozaklabs</dd></div>
            </dl>
            <div className="seal" aria-hidden="true">
              <svg className="rot" viewBox="0 0 150 150">
                <defs>
                  <path id="seal-path" d="M75 75m-60 0a60 60 0 1 1 120 0a60 60 0 1 1-120 0" />
                </defs>
                <circle cx="75" cy="75" r="73" />
                <circle className="dash" cx="75" cy="75" r="47" />
                <text>
                  <textPath href="#seal-path" textLength={370}>
                    NOZAKLABS LLC · TAX REG. NO. {COMPANY.taxRegistrationNo} ·
                  </textPath>
                </text>
              </svg>
              <Fold id="seal" className="mk" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="sec contact sec-watch" id="contact">
        <div className="wrap">
          <div className="sheet" data-rv="" data-sheet="6 of 6" data-name="Contact">
            <SheetHead
              eyebrow="Contact"
              title="Start a conversation."
              lede="Tell us who you are and what you have in mind. A school, a course, a system that needs building: we read every message."
            />
            <form action={CONTACT_FORM_ENDPOINT} method="POST">
              <input type="hidden" name="_subject" value="nozaklabs.com enquiry" />
              <div className="row">
                <div className="fld">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" required autoComplete="name" />
                </div>
                <div className="fld">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required autoComplete="email" />
                </div>
              </div>
              <div className="fld">
                <label htmlFor="organisation">Organisation</label>
                <input
                  type="text"
                  id="organisation"
                  name="organisation"
                  autoComplete="organization"
                  placeholder="School, company or independent"
                />
              </div>
              <div className="fld">
                <label htmlFor="interest">What brings you here?</label>
                <select id="interest" name="interest" required defaultValue="">
                  <option value="">Select one</option>
                  <option value="lurnialp-school">lurniALP for a school or learning centre</option>
                  <option value="content">Content or curriculum collaboration</option>
                  <option value="build">Software, automation or AI build</option>
                  <option value="training">Training or a workshop</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="row">
                <div className="fld">
                  <label htmlFor="budget">Budget range (optional)</label>
                  <select id="budget" name="budget" defaultValue="">
                    <option value="">Prefer not to say</option>
                    <option value="under-2k">Under $2k</option>
                    <option value="2k-10k">$2k–$10k</option>
                    <option value="10k-25k">$10k–$25k</option>
                    <option value="25k-plus">$25k+</option>
                    <option value="exploratory">Not sure yet</option>
                  </select>
                </div>
                <div className="fld">
                  <label htmlFor="timeline">Timeline (optional)</label>
                  <select id="timeline" name="timeline" defaultValue="">
                    <option value="">No timeline yet</option>
                    <option value="this-month">This month</option>
                    <option value="1-2-months">Next 1–2 months</option>
                    <option value="this-quarter">This quarter</option>
                  </select>
                </div>
              </div>
              <div className="fld">
                <label htmlFor="message">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Who you are, what you have in mind, and what success would look like."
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
              <div className="btns">
                <button className="btn btn-1" type="submit">Send message</button>
              </div>
            </form>
            <p className="small">We reply within 48 hours on working days, Sunday to Thursday, Cairo time.</p>
            <p className="small">
              Or email directly: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
            <p className="small">
              Partnerships, schools and educators:{" "}
              <a href={`mailto:${COMPANY.partnersEmail}`}>{COMPANY.partnersEmail}</a>
            </p>
            <p className="small">
              A question about a child&apos;s lurniALP account?{" "}
              <a href={`mailto:${LURNIALP.supportEmail}`}>{LURNIALP.supportEmail}</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
