import { Link } from "react-router";
import { PAGES, PageHead, useTitle } from "../parts";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <>
      <PageHead title="That page is not here." lead="It may have moved when the site was rebuilt. These are the pages that exist.">
        <Link to="/" className="btn">Go to the home page</Link>
      </PageHead>
      <section className="section--s">
        <div className="container">
          <ul className="typelist">
            {PAGES.map((p) => <li key={p.to}><Link className="link" to={p.to}>{p.label}</Link></li>)}
            <li><Link className="link" to="/apply">Apply</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
