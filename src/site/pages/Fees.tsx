import { Link } from "react-router";
import { PageHead, useTitle } from "../parts";
import { FEES, PAYMENT_METHODS, SCHOOL, intakeYear, setTotal, whatsappLink } from "../data/school";

export default function Fees() {
  useTitle("Fees");
  return (
    <>
      <PageHead title={`Fees for ${intakeYear}.`} lead="Per term, paid at the school office in instalments." />

      <section className="section--s" data-reveal>
        <div className="container">
          <table className="fees-table">
            <caption className="visually-hidden">School fees per term for {intakeYear}</caption>
            <thead>
              <tr><th scope="col">Level</th><th scope="col">Streams</th><th scope="col">Per term</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{FEES.oLevel.label}</th>
                <td data-label="Streams">O Level, every subject</td>
                <td className="amount" data-label="Per term">${FEES.oLevel.perTerm}</td>
              </tr>
              <tr>
                <th scope="row">{FEES.aLevelSciences.label}</th>
                <td data-label="Streams">Pure Sciences</td>
                <td className="amount" data-label="Per term">${FEES.aLevelSciences.perTerm}</td>
              </tr>
              <tr>
                <th scope="row">{FEES.aLevelCommercialsArts.label}</th>
                <td data-label="Streams">Business Sciences, Humanities</td>
                <td className="amount" data-label="Per term">${FEES.aLevelCommercialsArts.perTerm}</td>
              </tr>
              <tr>
                <th scope="row">Boarding, on top of the fees</th>
                <td data-label="Streams">Every level</td>
                <td data-label="Per term"><span className="fill" data-fill="boarding-fee">To be announced</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head">
              <h2>Five ways to pay.</h2>
              <p className="lead">Every payment gets a printed receipt.</p>
            </div>
            <ul className="typelist split__body">{PAYMENT_METHODS.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head"><h2>Joining part of the way through a term.</h2></div>
            <div className="split__body">
              <p className="statement">A student who joins after a term starts pays for the months that are left, not the whole term.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="grid fee">
            <p className="fee__figure" aria-hidden="true">${setTotal("Boys")}</p>
            <div className="fee__copy">
              <h2>The full uniform, paid for separately.</h2>
              <p className="muted">${setTotal("Boys")} for boys and ${setTotal("Girls")} for girls, bought from the school’s uniform shop.</p>
              <p><Link className="link" to="/admissions#uniform">The uniform, piece by piece</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="grid close">
              <div className="close__head">
                <h2>A question about fees?</h2>
                <p className="lead">Message the school office on WhatsApp, or call.</p>
                <div className="hero__actions">
                  <a className="btn" href={whatsappLink("Hello, I have a question about Edumax fees.")} target="_blank" rel="noreferrer">Message on WhatsApp</a>
                </div>
              </div>
              <address className="close__where">
                {SCHOOL.phones.map((p) => <a key={p} href={`tel:+263${p.replace(/\s/g, "").slice(1)}`}>{p}</a>)}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
