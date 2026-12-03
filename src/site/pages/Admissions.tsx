import { Link } from "react-router";
import { PageHead, UniformList, useTitle } from "../parts";
import { intakeYear } from "../data/school";

export default function Admissions() {
  useTitle("Admissions");
  return (
    <>
      <PageHead
        title={`Places for ${intakeYear} in Form 1 and Lower 6.`}
        lead="Apply online. A place is held once the registration fee is paid at the school office."
      >
        <Link to="/apply" className="btn">Apply for {intakeYear}</Link>
        <Link to="/fees" className="btn btn--quiet">See the fees</Link>
      </PageHead>

      <section className="section" data-reveal>
        <div className="container">
          <h2 style={{ fontSize: "var(--text-section)", marginBottom: "var(--space-2xl)" }}>From application to a place.</h2>
          <ol className="steps">
            <li><h3>Apply online</h3><p>Birth certificate, last school and grade, a parent’s phone.</p></li>
            <li><h3>Pay the registration fee</h3><p>At the school office.</p></li>
            <li><h3>Receive a REG number</h3><p>Your child’s place for {intakeYear}.</p></li>
          </ol>
        </div>
      </section>

      <section className="section--l" id="uniform" data-reveal>
        <div className="container">
          <h2 style={{ fontSize: "var(--text-section)" }}>The full uniform, priced.</h2>
          <p className="lead" style={{ marginTop: "var(--space-md)", marginBottom: "var(--space-2xl)" }}>From the school’s uniform shop, where pieces are also sold one at a time.</p>
          <UniformList />
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="grid close">
              <div className="close__head">
                <h2>Day and boarding places.</h2>
                <p className="lead">Boarders pay a boarding fee on top of the term’s fees.</p>
                <div className="hero__actions">
                  <Link to="/apply" className="btn">Apply for {intakeYear}</Link>
                  <Link to="/contact" className="btn btn--quiet">Ask about boarding</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
