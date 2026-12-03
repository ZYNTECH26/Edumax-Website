import { Link } from "react-router";
import { Photo, SkillArt, StreamSwitcher, useTitle } from "../parts";
import { FEES, FUTURE_SKILLS, SCHOOL, intakeYear } from "../data/school";
import blazers from "../../assets/gallery/campus-12.jpg";
import sportsDay from "../../assets/gallery/campus-01.jpg";
import netball from "../../assets/gallery/campus-10.jpg";
import football from "../../assets/gallery/campus-09.jpg";

const tel = (p: string) => `tel:+263${p.replace(/\s/g, "").slice(1)}`;

/** The headline, word by word, so each word can rise in turn. */
const HEADLINE: (string | { em: string })[][] = [
  ["Igniting", "innovation", "in"],
  [{ em: "every" }, "student."],
];

/** What a school day looks like, told rather than timetabled. */
const DAY = [
  { when: "07:30", title: "The first bell", text: "Blazers on, and the first lessons begin." },
  { when: "10:25", title: "A short break", text: "Fifteen minutes outside, then back to class." },
  { when: "Through the day", title: "Labs, code and languages", text: "Science practicals, coding, AI and robotics, French and German." },
  { when: "13:00", title: "Lunch", text: "Lunch together, then the afternoon." },
  { when: "Tuesday and Thursday", title: "Clubs and sport", text: "Afternoons for clubs, football and netball." },
  { when: "15:30", title: "Home time", text: "Day scholars head home; boarders stay on." },
]

export default function Home() {
  useTitle("");
  let w = 0;
  return (
    <>
      <section className="hero">
        <div className="hero__backdrop" aria-hidden="true">
          <span className="hero__glow hero__glow--gold" />
          <span className="hero__glow hero__glow--navy" />
        </div>
        <div className="container hero__inner">
          <h1 className="hero__title" aria-label="Igniting innovation in every student.">
            {HEADLINE.map((line, l) => (
              <span className="hero__line" key={l} aria-hidden="true">
                {line.map((word) => {
                  const i = w++;
                  return typeof word === "string"
                    ? <span className="hero__word" key={word} style={{ ["--i" as string]: i }}>{word}</span>
                    : (
                      <span className="hero__word hero__em" key={word.em} style={{ ["--i" as string]: i }}>
                        {word.em}
                        <svg className="hero__swash" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M4 16 C 60 4, 150 4, 216 14" /></svg>
                      </span>
                    );
                })}
              </span>
            ))}
          </h1>

          <p className="lead hero__lead">Form&nbsp;1 to Upper&nbsp;6 in Budiriro, with coding, AI and robotics.</p>
          <div className="hero__actions hero__ctas">
            <Link to="/apply" className="btn btn--glow">Apply for {intakeYear}</Link>
            <Link to="/contact" className="btn btn--quiet">Book a school visit</Link>
          </div>

          <div className="bento">
            <Photo className="tile tile--photo" slot="hero" src={blazers} w={768} h={1020} priority position="50% 28%"
              alt="Form 1 girls in navy blazers with gold piping, standing in a row on the school field"
              caption={<><span className="tile__piping" data-keep aria-hidden="true" /><span className="tile__tag" data-keep>Day and boarding, Form 1 to Upper 6</span></>} />
            <Link to="/apply" className="tile tile--enrol" style={{ ["--i" as string]: 1 }}>
              <div>
                <h2>Enrol for {intakeYear}.</h2>
                <p>Hold your child’s place in Form&nbsp;1 or Lower&nbsp;6.</p>
              </div>
              <span className="tile__link">Start your application</span>
            </Link>
            <Link to="/fees" className="tile tile--fees" style={{ ["--i" as string]: 2 }}>
              <div>
                <p className="tile__amt">${FEES.oLevel.perTerm}</p>
                <p className="tile__unit">a term for Form&nbsp;1 to 4 in {intakeYear}</p>
                <p className="tile__sub">A Level ${FEES.aLevelCommercialsArts.perTerm} or ${FEES.aLevelSciences.perTerm} a term</p>
              </div>
              <span className="tile__link">See all fees</span>
            </Link>
          </div>

        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid day">
            <div className="day__intro" data-reveal>
              <h2>A day at Edumax.</h2>
              <p className="lead">Monday to Friday, from the first bell to home time.</p>
              <p className="day__hours" aria-label="07:30 to 15:30"><span>07:30</span><i aria-hidden="true" /><span>15:30</span></p>
            </div>
            <div className="daypath">
              <span className="daypath__fill" aria-hidden="true" />
              <ol>
              {DAY.map((d, i) => (
                <li key={d.title} data-reveal style={{ ["--i" as string]: i % 2 }}>
                  <span className="daypath__when">{d.when}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="skills__head">
              <h2>Coding, AI and robotics.</h2>
              <p className="lead">The skills the next ten years will ask for, taught hands-on in the computer lab.</p>
            </div>
            <div className="skills__grid">
              {FUTURE_SKILLS.map((s, i) => (
                <article className="skill" key={s.key} style={{ ["--i" as string]: i }}>
                  <SkillArt kind={s.key} />
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                </article>
              ))}
            </div>
            <p className="skills__langs">And <strong>French and German</strong>, compulsory for every student from Form&nbsp;1.</p>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="grid streams">
            <div className="streams__head">
              <h2>Three A&nbsp;Level streams.</h2>
              <p className="lead">Pure Sciences, Business Sciences or Humanities, chosen for Lower&nbsp;6.</p>
              <p><Link className="link" to="/academics">The full curriculum</Link></p>
            </div>
            <div className="streams__panel"><StreamSwitcher /></div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="section-head">
            <h2>Clear fees for {intakeYear}.</h2>
            <p className="lead">Per term, paid in instalments by cash, EcoCash, swipe or bank transfer.</p>
          </div>
          <div className="fee-cards">
            <article className="fee-card fee-card--feature" style={{ ["--i" as string]: 0 }}>
              <h3>O Level, Form 1 to 4</h3>
              <p className="fee-card__amt">${FEES.oLevel.perTerm}<span>a term</span></p>
              <ul><li>The full ZIMSEC curriculum</li><li>Coding, AI and robotics</li><li>French and German</li></ul>
              <Link to="/apply" className="btn">Apply</Link>
            </article>
            <article className="fee-card" style={{ ["--i" as string]: 1 }}>
              <h3>A Level sciences</h3>
              <p className="fee-card__amt">${FEES.aLevelSciences.perTerm}<span>a term</span></p>
              <ul><li>Mathematics, Physics, Chemistry, Biology</li><li>Practicals in the science lab</li></ul>
              <Link to="/apply" className="btn btn--quiet">Apply</Link>
            </article>
            <article className="fee-card" style={{ ["--i" as string]: 2 }}>
              <h3>A Level commercials and arts</h3>
              <p className="fee-card__amt">${FEES.aLevelCommercialsArts.perTerm}<span>a term</span></p>
              <ul><li>Accounting, Business Studies, Economics</li><li>Geography, History, Literature, Divinity</li></ul>
              <Link to="/apply" className="btn btn--quiet">Apply</Link>
            </article>
          </div>
          <p className="fee-note">Boarders pay a boarding fee on top. <Link className="link" to="/fees">All fees and the uniform</Link></p>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="grid life">
            <div className="life__head">
              <h2>Clubs every Tuesday and Thursday.</h2>
              <p className="lead">Both afternoons after lunch, and sport through the year.</p>
            </div>
            <div className="life__big">
              <Photo className="life__big-photo" slot="life-1" src={sportsDay} w={1000} h={750}
                alt="Students in gold sports shirts and navy tracksuits at sports day" />
              <p className="figure-caption">Sports day.</p>
            </div>
            <div className="life__side">
              <div>
                <Photo className="life__small" slot="life-2" src={netball} w={756} h={1008} position="50% 45%"
                  alt="The netball team in green and gold bibs" />
                <p className="figure-caption">The netball team.</p>
              </div>
              <div>
                <Photo className="life__small" slot="life-3" src={football} w={1280} h={1280} position="50% 55%"
                  alt="The football team in gold kit with their coach" />
                <p className="figure-caption">The football team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="grid close">
              <div className="close__head">
                <h2>Places for Form&nbsp;1 and Lower&nbsp;6 in {intakeYear}.</h2>
                <p className="lead">Apply online, and the admissions office will contact you about registering.</p>
                <div className="hero__actions">
                  <Link to="/apply" className="btn">Apply for {intakeYear}</Link>
                  <Link to="/admissions" className="btn btn--quiet">How admission works</Link>
                </div>
              </div>
              <address className="close__where">
                <span>{SCHOOL.address}</span>
                <span>{SCHOOL.landmark}</span>
                {SCHOOL.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
