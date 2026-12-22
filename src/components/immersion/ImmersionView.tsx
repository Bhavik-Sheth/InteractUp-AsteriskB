/* eslint-disable @next/next/no-img-element -- plain images so they paint inside Bend's canvas */
"use client";

import { useRef, useState, type ReactNode } from "react";
import { IMMERSION } from "@/lib/content";
import Bend from "@/components/canvasui/Bend";
import { Asterisk } from "@/components/shell/Doodles";
import ProposalDialog from "./ProposalDialog";
import styles from "./Immersion.module.css";

// Height of the bent strip at the top and bottom; everything between stays flat.
const FOLD = 120;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Head({ label, top, hot, children }: { label: string; top: string; hot: string; children?: ReactNode }) {
  return (
    <header className={styles.head}>
      <div className="eyebrow">{label}</div>
      <h2 className={`uppercase ${styles.h2}`}>
        {top} <span>{hot}</span>
      </h2>
      {children && <p className="body-sm">{children}</p>}
    </header>
  );
}

function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return <img className={`${styles.photo} ${className}`} src={`/immersion/${name}.jpg`} alt={alt} />;
}

function Tabs({ labels, active, onPick }: { labels: string[]; active: number; onPick: (i: number) => void }) {
  return (
    <div className={styles.tabs}>
      {labels.map((l, i) => (
        <button key={l} type="button" className={`${styles.pill} ${i === active ? styles.pillOn : ""}`} aria-pressed={i === active} onClick={() => onPick(i)}>
          {l}
        </button>
      ))}
    </div>
  );
}

function Games() {
  const [cat, setCat] = useState(0);
  const [picked, setPicked] = useState(IMMERSION.games[0].title);
  const id = IMMERSION.gameFilters[cat].id;
  const list = IMMERSION.games.filter((g) => id === "all" || g.cat === id);
  const active = list.find((g) => g.title === picked) ?? list[0];

  return (
    <div className={styles.block}>
      <Head label="STRATEGIC & TECHNICAL COMPETITIONS" top="Curated Mind Games &" hot="Applied Arenas" />
      <Tabs labels={IMMERSION.gameFilters.map((f) => f.label)} active={cat} onPick={setCat} />
      <div className={styles.split}>
        <div className={styles.list}>
          {list.map((g, i) => (
            <button key={g.title} type="button" className={`${styles.row} ${g === active ? styles.rowOn : ""}`} aria-pressed={g === active} onClick={() => setPicked(g.title)}>
              <b>{String(i + 1).padStart(2, "0")}. {g.title}</b>
              <span>{g.focus}</span>
            </button>
          ))}
        </div>
        <div className={`card ${styles.detail}`}>
          <Photo name="games" alt="Students solving strategic mind games and sealed briefs" />
          <div className="eyebrow">{active.focus} · FIT: {active.fit}</div>
          <h3 className="title uppercase">{active.title}</h3>
          <p className="body-sm">{active.desc}</p>
          <p className={styles.note}>And many more custom formats—calibrated to your department&apos;s academic goals before the cohort arrives.</p>
        </div>
      </div>
    </div>
  );
}

function Delhi() {
  const [more, setMore] = useState(false);
  return (
    <>
      <div className={styles.monuments}>
        {IMMERSION.monuments.map((m) => (
          <article key={m.name} className={`card ${styles.monument}`}>
            <Photo name={m.img} alt={m.name} />
            <div>
              <div className="eyebrow">{m.tag}</div>
              <h3 className="title uppercase">{m.name}</h3>
              <p className="body-sm">{m.desc}</p>
            </div>
          </article>
        ))}
      </div>
      <button type="button" className={`btn btn--paper ${styles.center}`} aria-expanded={more} onClick={() => setMore(!more)}>
        {more ? "Show fewer destinations" : `See more destinations (+${IMMERSION.morePlaces.length})`}
      </button>
      {more && (
        <div className={styles.grid2}>
          {IMMERSION.morePlaces.map((p) => (
            <article key={p.name} className={`card ${styles.pad}`}>
              <div className="eyebrow">{p.tag}</div>
              <h3 className="title uppercase">{p.name}</h3>
              <p className="body-sm">{p.desc}</p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

function Itinerary() {
  const [day, setDay] = useState(0);
  const d = IMMERSION.itinerary[day];
  return (
    <>
      <Tabs labels={IMMERSION.itinerary.map((x) => x.tab)} active={day} onPick={setDay} />
      <div className={`card ${styles.pad}`}>
        <h3 className="title uppercase">{d.title}</h3>
        <ul className={styles.bullets}>
          {d.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </>
  );
}

export default function ImmersionView() {
  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const propose = () => dialog.current?.showModal();

  // Bend owns the scroll container: it is the parent of our root.
  // Sections land just below the top fold.
  const jump = (id: string) => {
    const scroller = root.current?.parentElement;
    const el = root.current?.querySelector<HTMLElement>(`#${id}`);
    if (!scroller || !el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ top: el.offsetTop - FOLD - 8, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <nav className={styles.nav} aria-label="Immersion sections">
        {IMMERSION.sections.map((s) => (
          <button key={s.id} type="button" className={styles.pill} onClick={() => jump(s.id)}>{s.label}</button>
        ))}
        <button type="button" className={`${styles.pill} ${styles.pillCta}`} onClick={propose}>Request Proposal</button>
      </nav>

      <Bend className={styles.bend} zone={FOLD} rounding={FOLD} angle={55}>
        <div ref={root} className={styles.page}>
          <section className={styles.hero}>
            <div className={styles.block}>
              <div className="eyebrow">{IMMERSION.eyebrow}</div>
              <h1 className={`uppercase ${styles.h1}`}>
                {IMMERSION.headline[0]} <span>{IMMERSION.headline[1]}</span>
              </h1>
              <p className="body">{IMMERSION.intro}</p>
              <div className={styles.actions}>
                <button type="button" className="btn" onClick={propose}>Partner with us</button>
                <button type="button" className="btn btn--paper" onClick={() => jump("investment")}>Estimate cohort investment</button>
              </div>
            </div>
            <figure className={styles.figure}>
              <Asterisk size={72} color="var(--orange)" style={{ position: "absolute", right: -20, top: -30, zIndex: 1 }} />
              <Photo name="hero" alt="University students collaborating in an experiential leadership workshop" />
              <figcaption>
                <span>Practical Learning • Real-World Exposure • Personal Growth</span>
                <b>Customizable per department</b>
              </figcaption>
            </figure>
          </section>

          <dl className={styles.facts}>
            {IMMERSION.facts.map((f) => (
              <div key={f.l} className={`card ${styles.pad}`}>
                <dt className="eyebrow">{f.l}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>

          <section id="pedagogy" className={styles.block}>
            <Head label="01 / PEDAGOGICAL ARCHITECTURE" top="Designed for Deans," hot="IQAC & Placement Cells">
              Every module follows a four-stage experiential learning cycle—ensuring students do not merely participate in activities, but internalize habits of leadership and rigour.
            </Head>
            <ol className={styles.grid4}>
              {IMMERSION.cycle.map((s, i) => (
                <li key={s.name} className={`card ${styles.pad}`}>
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="title uppercase">{s.name}</h3>
                  <p className="body-sm">{s.body}</p>
                </li>
              ))}
            </ol>
            <h3 className="title uppercase">Core Competencies &amp; Technical Capabilities</h3>
            <p className="body-sm">Calibrated for Management, Engineering, Law &amp; Liberal Arts cohorts</p>
            <div className={styles.chips}>
              {IMMERSION.competencies.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
            </div>
          </section>

          <section id="workshops" className={styles.block}>
            <Head label="02 / WORKSHOPS & PERFORMANCE ARENAS" top="High-Accountability" hot="Stages">
              Expert-led sessions on Personality Development, Youth Empowerment, Soft Skills, and Personal Effectiveness paired with competitive formats:
            </Head>
            <Photo name="pitch" alt="Student delivering a persuasive business pitch on stage" className={styles.wide} />
            <div className={styles.grid2}>
              {IMMERSION.workshops.map((w) => (
                <article key={w.name} className={`card ${styles.pad}`}>
                  <h3 className="title uppercase">{w.name}</h3>
                  <p className="body-sm">{w.body}</p>
                </article>
              ))}
            </div>
            <div className={styles.dark}>
              <div className="eyebrow text-lime">ASSESSMENT SYSTEM</div>
              <h3 className="title uppercase">Individual Tracking &amp; InteractUp Credits</h3>
              <p className="body-sm">
                Participants are observed across behavioural dimensions beyond classroom exams. Performance across every round earns <strong>InteractUp Credits</strong>—our exclusive fictional currency driving strategic resource allocation, accountability, and final honours.
              </p>
              <div className={styles.grid4}>
                {IMMERSION.assessment.map((a) => <span key={a} className={styles.darkTile}>{a}</span>)}
              </div>
            </div>
          </section>

          <section id="simulations" className={styles.block}>
            <Head label="03 / FLAGSHIP FIELD SIMULATION" top="The Real Delhi" hot="Market Challenge">
              Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.
            </Head>
            <div className={styles.chips}>
              {IMMERSION.market.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
            </div>
            <Photo name="market" alt="Students strategizing outdoors during the Real Delhi Market Challenge" className={styles.wide} />
            <Games />
          </section>

          <section id="delhi" className={styles.block}>
            <Head label="04 / CITY & CULTURAL EXPOSURE" top="Delhi Sightseeing &" hot="Iconic Landmarks">
              Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your cohort&apos;s academic focus and total immersion days.
            </Head>
            <Delhi />
            <Photo name="evening" alt="University students at an acoustic live music evening and awards celebration" className={styles.wide} />
            <div className={styles.grid2}>
              <article className={`card ${styles.pad}`}>
                <div className="eyebrow">EVENINGS &amp; CELEBRATION</div>
                <h3 className="title uppercase">Live Music, Jam &amp; Grand Finale</h3>
                <ul className={styles.bullets}>
                  {IMMERSION.evenings.map((x) => <li key={x.k}><b>{x.k}:</b> {x.v}</li>)}
                </ul>
              </article>
              <article className={`card ${styles.pad}`}>
                <div className="eyebrow">BEYOND THE IMMERSION</div>
                <h3 className="title uppercase">Post-Immersion Pathways</h3>
                <ul className={styles.bullets}>
                  {IMMERSION.pathways.map((x) => <li key={x.k}><b>{x.k}:</b> {x.v}</li>)}
                </ul>
                <p className={styles.note}>Subject to respective event eligibility &amp; selection.</p>
              </article>
            </div>
          </section>

          <section id="itinerary" className={styles.block}>
            <Head label="05 / MODULAR SCHEDULE" top="Flexible & Extendable" hot="Programme Structure">
              Start with our signature 2-day core or extend up to 7 days with industry visits, technical sprints, and deeper Delhi circuits.
            </Head>
            <Itinerary />
          </section>

          <section id="investment" className={styles.block}>
            <div className={styles.dark}>
              <div className="eyebrow text-lime">06 / INSTITUTIONAL INVESTMENT</div>
              <h2 className={`uppercase ${styles.h2}`}>Cohort Budget <span>Estimator</span></h2>
              <p className="body-sm">All-inclusive programmes <strong>starting from ₹3,000 per student per day</strong>.</p>
              <label className={styles.range}>
                <span>Cohort Size <b>{students} students</b></span>
                <input type="range" min={15} max={120} step={5} value={students} onChange={(e) => setStudents(Number(e.target.value))} />
              </label>
              <label className={styles.range}>
                <span>Immersion Duration (Extendable) <b>{days} days</b></span>
                <input type="range" min={2} max={7} value={days} onChange={(e) => setDays(Number(e.target.value))} />
              </label>
              <div className={styles.total}>
                <span>Starting rate per student <b>{inr(IMMERSION.ratePerDay * days)}</b></span>
                <span>Estimated Cohort Total (Starting) <strong>{inr(IMMERSION.ratePerDay * days * students)}</strong></span>
              </div>
              <p className="body-sm">Final institutional quotes scale with accommodation tier, custom technical workshops, and extended Delhi/NCR industry visits.</p>
              <button type="button" className="btn" onClick={propose}>Request tailored proposal</button>
            </div>
            <div className={styles.grid2}>
              <article className={`card ${styles.pad}`}>
                <h3 className="title uppercase">All-Inclusive Programme Coverage</h3>
                <ul className={styles.bullets}>
                  {IMMERSION.coverage.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </article>
              <article className={`card ${styles.pad}`}>
                <h3 className="title uppercase">Institutional &amp; Student Learning Outcomes</h3>
                <ol className={styles.bullets}>
                  {IMMERSION.outcomes.map((c) => <li key={c}>{c}</li>)}
                </ol>
              </article>
            </div>
          </section>

          <footer className={styles.footer}>
            <img src="/logo.png" alt="InteractUp logo" />
            <p>Practical Learning. Real-World Exposure. Personal Growth.</p>
            <p>University Immersion Program • New Delhi</p>
          </footer>
        </div>
      </Bend>

      <ProposalDialog ref={dialog} students={students} days={days} />
    </>
  );
}
