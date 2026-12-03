import { PageHead, Photo, SkillArt, StreamSwitcher, useTitle } from "../parts";
import { WEEK } from "../data/timetable";
import { FUTURE_SKILLS } from "../data/school";
import chemistry from "../../assets/gallery/chemistry-lab.jpg";
import computers from "../../assets/gallery/computer-lab.jpg";

/** Every O Level subject taught in Form 1 to 4, most periods first. */
const O_LEVEL = (() => {
  const count = new Map<string, number>();
  for (const days of Object.values(WEEK)) for (const periods of Object.values(days)) for (const s of Object.values(periods)) {
    if (s !== "Clubs") count.set(s, (count.get(s) ?? 0) + 1);
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s);
})();

export default function Academics() {
  useTitle("Academics");
  return (
    <>
      <PageHead
        title="ZIMSEC and Cambridge, Form 1 to Upper 6."
        lead={`${O_LEVEL.length} O Level subjects, three A Level streams, coding, AI and robotics, and two foreign languages.`}
      />

      <section className="section" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head">
              <h2>O Level, Form 1 to 4.</h2>
              <p className="lead">Every subject taught, the most periods first.</p>
            </div>
            <ul className="typelist split__body">{O_LEVEL.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="grid streams">
            <div className="streams__head">
              <h2>A Level, Lower and Upper 6.</h2>
              <p className="lead">Four subjects in one of three streams.</p>
            </div>
            <div className="streams__panel"><StreamSwitcher /></div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="skills__head">
              <h2>Coding, AI and robotics.</h2>
              <p className="lead">Taught hands-on in the computer lab, beside French and German, which every student takes.</p>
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
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <h2 style={{ fontSize: "var(--text-section)", marginBottom: "var(--space-xl)" }}>Two laboratories.</h2>
          <div className="grid pair">
            <figure>
              <Photo className="pair__photo" slot="lab-science" src={chemistry} w={588} h={393} position="50% 40%" alt="A chemistry practical in the science laboratory" />
              <figcaption className="figure-caption">Biology, Chemistry and Physics practicals in the science laboratory.</figcaption>
            </figure>
            <figure>
              <Photo className="pair__photo" slot="lab-computer" src={computers} w={678} h={452} alt="Desktop computers in the computer laboratory" />
              <figcaption className="figure-caption">Coding, AI and robotics in the computer laboratory.</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
