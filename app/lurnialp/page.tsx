import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LURNIALP } from "../company";

// The lurniALP product page. This is the only place (with the product card on
// the home page) where lurniALP's own colours are used.
//
// Every claim is taken from lurnialp-web, app/(marketing)/i18n/marketing-copy.ts
// (EN), in the order of its About page (components/AboutStage.tsx). Do not add
// claims that are not there (no exam board names, no results promises, no
// vendor or model names). The price is lib/payment-config.ts MARKETING_PRICE_EGP.

const TITLE = "lurniALP — a Nozaklabs product";
const DESCRIPTION =
  "lurniALP starts with a diagnostic, then builds a monthly skills programme around it. English for Years 5 to 10, built and run by Nozaklabs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/lurnialp" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/lurnialp",
    siteName: "Nozaklabs",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Nozaklabs. Learning products, engineered." }],
  },
};

const CURRICULA = [
  { name: "Primary English", years: "Years 5-6" },
  { name: "Lower Secondary English", years: "Years 7-9" },
  { name: "High School ESL", years: "Year 10" },
];

const STARS = [
  { left: "18%", top: "14%" },
  { left: "39%", top: "9%", animationDelay: ".8s" },
  { left: "62%", top: "20%", animationDelay: "1.6s" },
  { left: "81%", top: "11%", animationDelay: ".4s" },
  { left: "28%", top: "30%", animationDelay: "2.1s" },
  { left: "72%", top: "6%", animationDelay: "1.2s" },
];

function Step({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <article className="step" data-scrub="">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="plot" data-rv="">
        {title}
      </h2>
      {children}
    </article>
  );
}

function VisitLink() {
  return (
    <a className="btn btn-gold" href={LURNIALP.url} target="_blank" rel="noopener noreferrer">
      Visit lurnialp.com
    </a>
  );
}

export default function LurniAlpPage() {
  return (
    <main className="page lpage">
      <section className="lhero sec-watch">
        <div className="lscene">
          <Image
            src="/lurnialp/fen-gaze-1920.v1.webp"
            alt="Fen, a navy fennec fox, stands on a moonlit desert dune and looks up at the night sky."
            fill
            priority
            sizes="100vw"
          />
          {STARS.map((s, i) => (
            <span className="tw" style={s} key={i} />
          ))}
        </div>
        <div className="wrap">
          <p className="crumb">
            <Link href="/#products">Our products</Link> / lurniALP
          </p>
          <Image
            className="lurni-logo"
            src="/lurnialp/lurni-logo-2026-night.svg"
            alt="lurniALP"
            width={296}
            height={89}
            priority
          />
          <p className="eyebrow">Diagnostic-led learning</p>
          <h1 className="plot">Know exactly what your child needs to learn.</h1>
          <p className="lede">
            lurniALP starts with a diagnostic, then builds a monthly skills programme around it.
          </p>
          <div className="btns">
            <VisitLink />
            <p className="small">lurniALP is a product of Nozaklabs.</p>
          </div>
        </div>
      </section>

      <section className="sec sec-watch">
        <div className="wrap">
          <div className="steps">
            <span className="rail" data-scrub="through"><i /></span>

            <Step eyebrow="Diagnostic" title="Nothing unlocks until we know exactly where your child stands.">
              <p>
                Before any practice begins, a short diagnostic maps what your child already knows and where the
                real gaps are. No guessing, and no starting from scratch on skills they have already mastered.
              </p>
            </Step>

            <Step eyebrow="Teach, then practise" title="Every skill is taught before it is tested.">
              <ul>
                <li>A short teach-me explanation opens every skill, before the first practice question.</li>
                <li>Questions your child answers are graded instantly with real-time feedback.</li>
                <li>Mastering a skill moves your child up its own difficulty ladder, question by question.</li>
              </ul>
            </Step>

            <Step eyebrow="Word Bank" title="The dictionary your child writes.">
              <p style={{ marginBottom: 14 }}>
                Every word your child doesn&apos;t know yet is a chance to grow, and My Word Bank makes sure none
                of them slip away.
              </p>
              <ul>
                <li><b>Improve My Vocabulary.</b> Vocabulary practice that keeps going as long as they do.</li>
                <li><b>Word Race.</b> Race your friend.</li>
              </ul>
            </Step>

            <Step eyebrow="Timed, exam-style practice" title="Practise like it's the real thing.">
              <p>
                One clock for the whole set, with free rein to revisit and change any answer before time runs
                out — practice that feels like a real paper, not just another set of questions.
              </p>
            </Step>

            <Step eyebrow="For parents" title="The whole picture, whenever you want it.">
              <ul>
                <li>A weekly view of where the gaps are.</li>
                <li>An online-now indicator, so you know when your child is practising.</li>
                <li>A report for each child, on your own dashboard.</li>
                <li>Withdraw your consent any time.</li>
              </ul>
            </Step>

            <Step eyebrow="Choose a curriculum" title="Every skill your child masters lights a star.">
              <ul className="chips" aria-label="Curricula">
                {CURRICULA.map((c) => (
                  <li key={c.name}>
                    {c.name} <small>· {c.years}</small>
                  </li>
                ))}
              </ul>
              <p className="price">
                <b>599 EGP</b> per child, per month
              </p>
              <p>Fen and Miu. Your child picks a buddy at first login, and can change any time.</p>
              <div className="pair">
                <div className="buddy">
                  <div className="ph">
                    <Image src="/lurnialp/fen.webp" alt="Fen, a navy fennec fox" width={350} height={480} />
                  </div>
                  <b>Fen</b>
                </div>
                <div className="buddy">
                  <div className="ph">
                    <Image src="/lurnialp/miu.webp" alt="Miu, a grey kitten" width={350} height={480} />
                  </div>
                  <b>Miu</b>
                </div>
              </div>
            </Step>
          </div>
          <div className="btns lend">
            <VisitLink />
            <p className="small">
              Parents with a question: <a href={`mailto:${LURNIALP.supportEmail}`}>{LURNIALP.supportEmail}</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
