import { Link } from "react-router";
import { PageHead, Photo, useTitle } from "../parts";
import { SCHOOL } from "../data/school";
import blazers from "../../assets/gallery/campus-11.jpg";
import hats from "../../assets/gallery/chemistry-lab.jpg";

export default function About() {
  useTitle("About");
  return (
    <>
      <PageHead
        title={`Opened in ${SCHOOL.founded}, in Budiriro.`}
        lead="A day and boarding secondary school for Form 1 to Upper 6, teaching to ZIMSEC and Cambridge."
        photo={<Photo className="page-head__photo" slot="about" src={blazers} w={768} h={1020} priority position="50% 40%"
          alt="A row of Edumax students in navy blazers and gold jerseys on the school field" />}
      />

      <section className="section" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head"><h2>{SCHOOL.motto}.</h2></div>
            <div className="split__body">
              <p className="statement">The motto is why coding, AI and robotics sit beside Shona, Heritage Studies and Combined Science.</p>
              <p style={{ marginTop: "var(--space-lg)" }}><Link className="link" to="/academics">What students learn</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="grid page-head__row">
              <div className="page-head__text">
                <h2 style={{ fontSize: "var(--text-section)" }}>Navy blazer, gold piping.</h2>
                <p className="lead" style={{ marginTop: "var(--space-lg)" }}>A tie and a gold jersey under the blazer, a straw hat for girls and a sun hat for boys.</p>
                <p style={{ marginTop: "var(--space-lg)" }}><Link className="link" to="/admissions#uniform">The full uniform and its prices</Link></p>
              </div>
              <Photo className="page-head__photo" slot="uniform" src={hats} w={588} h={393} position="50% 30%"
                alt="Students in lab coats wearing the straw hat and the navy sun hat of the uniform" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
