import { Link } from "react-router";
import { PageHead, Photo, useTitle } from "../parts";
import team from "../../assets/gallery/campus-04.jpg";
import netball from "../../assets/gallery/campus-02.jpg";
import boys from "../../assets/gallery/campus-08.jpg";

export default function Life() {
  useTitle("Student life");
  return (
    <>
      <PageHead
        title="Sport, clubs and school pride."
        lead="Tuesday and Thursday afternoons belong to clubs and sport."
        photo={<Photo className="page-head__photo" slot="life-head" src={team} w={1000} h={750} priority position="50% 45%"
          alt="Students in gold sports shirts and navy tracksuits crouched together at sports day" />}
      />

      <section className="section" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head"><h2>After lessons.</h2></div>
            <div className="split__body">
              <p className="statement">After lunch on Tuesdays and Thursdays, lessons give way to clubs, football, netball and training for sports day.</p>
              <p style={{ marginTop: "var(--space-lg)" }}><Link className="link" to="/">What the rest of the day looks like</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <h2 style={{ fontSize: "var(--text-section)", marginBottom: "var(--space-xl)" }}>Teams in gold.</h2>
          <div className="grid pair">
            <figure>
              <Photo className="pair__photo" slot="life-netball" src={netball} w={756} h={1008} position="50% 50%" alt="The netball team lined up in green and gold bibs" />
              <figcaption className="figure-caption">The netball team.</figcaption>
            </figure>
            <figure>
              <Photo className="pair__photo" slot="life-football" src={boys} w={1000} h={750} position="50% 40%" alt="Boys from the football squad in gold and navy kit" />
              <figcaption className="figure-caption">Boys from the football squad.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section--l" data-reveal>
        <div className="container">
          <div className="field on-field">
            <div className="grid close">
              <div className="close__head">
                <h2>Results, fixtures and notices.</h2>
                <p className="lead">The school office posts them on the news page.</p>
                <div className="hero__actions"><Link to="/news" className="btn btn--quiet">Read the news</Link></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
