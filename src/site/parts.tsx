import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import logo from "../assets/egc-logo.png";
import { SCHOOL, STREAMS, UNIFORM_PRICES, UNIFORM_SETS, intakeYear, setTotal } from "./data/school";

// ── Pages, in nav order ──────────────────────────────────────────────────────
export const PAGES = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/fees", label: "Fees" },
  { to: "/student-life", label: "Student life" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

/** Sets the tab title for a page. */
export function useTitle(title: string) {
  useEffect(() => { document.title = title ? `${title}, ${SCHOOL.name}` : `${SCHOOL.name}, Budiriro, Harare`; }, [title]);
}

// ── Layout ───────────────────────────────────────────────────────────────────
export function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  // The pill nav firms up once the page moves under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // One reveal per page: sections fade up once as they arrive. Visible without
  // script (the .js class gates it) and still under reduced motion.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="nav__pill">
          <Link to="/" className="wordmark" aria-label={`${SCHOOL.name}, home`}>
            <img src={logo} alt="" width={36} height={36} />
            <span>{SCHOOL.short}</span>
          </Link>
          <ul className="nav__links">
            {PAGES.map((p) => <li key={p.to}><NavLink to={p.to}>{p.label}</NavLink></li>)}
          </ul>
          <Link to="/apply" className="btn btn--small nav__apply">Apply<span className="nav__apply-year">for {intakeYear}</span></Link>
          <button type="button" className="nav__menu" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close the menu" : "Open the menu"} onClick={() => setOpen((o) => !o)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open
                ? <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                : <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
        <div id="site-menu" className="nav__panel" hidden={!open}>
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            {PAGES.map((p) => <li key={p.to}><NavLink to={p.to}>{p.label}</NavLink></li>)}
          </ul>
          <Link to="/apply" className="btn">Apply for {intakeYear}</Link>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer on-field">
      <div className="container">
        <div className="grid footer__top">
          <div className="footer__where">
            <p className="footer__address">{SCHOOL.address}, {SCHOOL.landmark}</p>
            <p><a className="link" href={SCHOOL.mapUrl} target="_blank" rel="noreferrer">Open the map</a></p>
          </div>
          <div className="footer__phones">
            {SCHOOL.phones.map((p) => <a key={p} href={`tel:+263${p.replace(/\s/g, "").slice(1)}`}>{p}</a>)}
            <a href={`https://wa.me/${SCHOOL.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <ul className="footer__links">
          <li><Link to="/">Home</Link></li>
          {PAGES.map((p) => <li key={p.to}><Link to={p.to}>{p.label}</Link></li>)}
          <li><Link to="/apply">Apply</Link></li>
        </ul>
        <p className="footer__legal">{SCHOOL.name}, {SCHOOL.motto.toLowerCase()} since {SCHOOL.founded}.</p>
      </div>
    </footer>
  );
}

// ── Pieces ───────────────────────────────────────────────────────────────────
export function Photo({ src, alt, w, h, className = "", slot, position, priority, caption }: {
  src: string; alt: string; w: number; h: number; className?: string; slot: string;
  position?: string; priority?: boolean; caption?: ReactNode;
}) {
  return (
    <figure className={`photo ${className}`} data-slot={slot} data-alt={alt}>
      <img src={src} alt={alt} width={w} height={h} style={position ? { objectPosition: position } : undefined}
        loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})} />
      {caption}
    </figure>
  );
}

export function PageHead({ title, lead, children, photo }: { title: string; lead: string; children?: ReactNode; photo?: ReactNode }) {
  return (
    <section className={`page-head${photo ? "" : " page-head--plain"}`}>
      <div className="container">
        <div className="grid page-head__row">
          <div className="page-head__text">
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {children && <div className="hero__actions" style={{ marginTop: "var(--space-xl)" }}>{children}</div>}
          </div>
          {photo}
        </div>
      </div>
    </section>
  );
}

// ── Coding, AI and robotics: one small moving picture each ────────────────────
/** A code window whose lines type in, caret blinking. */
function CodeArt() {
  return (
    <div className="art-code" aria-hidden="true">
      <div className="art-code__bar"><i /><i /><i /></div>
      <code>
        <span style={{ ["--l" as string]: 0 }}><b>def</b> greet(name):</span>
        <span style={{ ["--l" as string]: 1 }}>{"  "}<b>return</b> <em>"Hello, "</em> + name</span>
        <span style={{ ["--l" as string]: 2 }}>&nbsp;</span>
        <span style={{ ["--l" as string]: 3 }}>greet(<em>"Budiriro"</em>)<i className="art-code__caret" /></span>
      </code>
    </div>
  );
}

/** A small network: signals run along the links, nodes pulse. */
function AiArt() {
  const layers = [[30, [34, 70, 106]], [100, [22, 54, 86, 118]], [170, [48, 92]]] as const;
  const links: [number, number, number, number][] = [];
  for (let l = 0; l < layers.length - 1; l++)
    for (const y1 of layers[l][1]) for (const y2 of layers[l + 1][1]) links.push([layers[l][0], y1, layers[l + 1][0], y2]);
  let n = 0;
  return (
    <svg className="art-ai" viewBox="0 0 200 140" aria-hidden="true">
      {links.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ ["--d" as string]: `${(i % 7) * -0.4}s` }} />)}
      {layers.map(([x, ys]) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" style={{ ["--d" as string]: `${(n++) * 0.25}s` }} />))}
    </svg>
  );
}

/** A robot arm reaching back and forth. */
function RobotArt() {
  return (
    <svg className="art-robot" viewBox="0 0 200 140" aria-hidden="true">
      <rect x="66" y="118" width="68" height="12" rx="4" className="art-robot__base" />
      <g className="art-robot__upper">
        <line x1="100" y1="114" x2="100" y2="64" />
        <circle cx="100" cy="114" r="8" className="art-robot__joint" />
        <g className="art-robot__fore">
          <line x1="100" y1="64" x2="146" y2="52" />
          <circle cx="100" cy="64" r="7" className="art-robot__joint" />
          <g className="art-robot__grip">
            <path d="M146 52 l12 -10 M146 52 l14 6" />
          </g>
        </g>
      </g>
    </svg>
  );
}

const ART = { coding: CodeArt, ai: AiArt, robotics: RobotArt };

export function SkillArt({ kind }: { kind: keyof typeof ART }) {
  const A = ART[kind];
  return <div className="skill__art"><A /></div>;
}

/** The three A Level streams, one at a time, with the term's fee. */
export function StreamSwitcher() {
  const [i, setI] = useState(0);
  const s = STREAMS[i];
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="A Level streams">
        {STREAMS.map((st, n) => (
          <button key={st.name} type="button" role="tab" aria-selected={n === i} aria-controls="stream-panel" onClick={() => setI(n)}>{st.name}</button>
        ))}
      </div>
      <div className="stream" id="stream-panel" role="tabpanel" aria-label={s.name}>
        <p className="stream__meta"><span className="muted">For {s.for.charAt(0).toLowerCase() + s.for.slice(1)}.</span><span className="stream__fee">${s.fee}<small> a term</small></span></p>
        <ul className="stream__subjects" key={s.name}>{s.subjects.map((sub, n) => <li key={sub} style={{ ["--i" as string]: n }}>{sub}</li>)}</ul>
      </div>
    </div>
  );
}

/** The full uniform for boys and for girls, priced piece by piece. */
export function UniformList() {
  const sets = useMemo(() => (["Boys", "Girls"] as const).map((k) => ({ k, total: setTotal(k), items: UNIFORM_SETS[k] })), []);
  return (
    <div className="uniform">
      {sets.map(({ k, total, items }) => (
        <div key={k} role="group" aria-label={`${k}' uniform`} className="uniform__set">
          <h3>{k}<span>${total}</span></h3>
          <ul>
            {items.map(([piece, qty]) => (
              <li key={piece}><span>{qty > 1 ? `${piece}, ${qty} of them` : piece}</span><span>${UNIFORM_PRICES[piece] * qty}</span></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
