import { useState, type FormEvent } from "react";
import { PageHead, useTitle } from "../parts";
import { SCHOOL, whatsappLink } from "../data/school";

const tel = (p: string) => `tel:+263${p.replace(/\s/g, "").slice(1)}`;

export default function Contact() {
  useTitle("Contact");
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // The enquiry goes out through WhatsApp: the button opens it with the
  // message written, and the parent presses send there.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const form = String(f.get("form") ?? "");
    const next: Record<string, string> = {};
    if (!name) next.name = "Write your name so the office knows who is asking.";
    if (!message) next.message = "Write your question.";
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.elements.namedItem(next.name ? "name" : "message") as HTMLElement)?.focus();
      return;
    }
    const text = [`Hello, my name is ${name}.`, form ? `I am asking about ${form}.` : "", message, phone ? `You can reach me on ${phone}.` : ""].filter(Boolean).join(" ");
    window.open(whatsappLink(text), "_blank", "noopener");
    setStatus("WhatsApp opened in a new tab with your message written. Press send there.");
  };

  return (
    <>
      <PageHead title={`${SCHOOL.address}.`} lead={`${SCHOOL.landmark.charAt(0).toUpperCase()}${SCHOOL.landmark.slice(1)}.`}>
        <a className="btn" href={`https://wa.me/${SCHOOL.whatsapp}`} target="_blank" rel="noreferrer">Message on WhatsApp</a>
        <a className="btn btn--quiet" href={SCHOOL.mapUrl} target="_blank" rel="noreferrer">Open the map</a>
      </PageHead>

      <section className="section" data-reveal>
        <div className="container">
          <div className="grid split">
            <div className="split__head">
              <h2>Call, or write to us.</h2>
              <p className="lead">The office answers questions about places, fees and boarding.</p>
            </div>
            <div className="split__body" style={{ display: "grid", gap: "var(--space-2xl)" }}>
              <dl className="facts">
                {SCHOOL.phones.map((p, i) => <div key={p}><dt>{i === 0 ? "Phone and WhatsApp" : "Phone"}</dt><dd><a className="link" href={tel(p)}>{p}</a></dd></div>)}
                <div><dt>Office hours</dt><dd><span className="fill" data-fill="office-hours">To be announced</span></dd></div>
              </dl>

              <form className="form" onSubmit={send} noValidate>
                <fieldset>
                  <legend>Ask on WhatsApp</legend>
                  <div className="field-row">
                    <label htmlFor="c-name">Your name</label>
                    <input id="c-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby="c-name-help" />
                    <p className={`help${errors.name ? " is-error" : ""}`} id="c-name-help">{errors.name ?? ""}</p>
                  </div>
                  <div className="field-row">
                    <label htmlFor="c-phone">Your phone number</label>
                    <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-describedby="c-phone-help" />
                    <p className="help" id="c-phone-help">So the office can call you back.</p>
                  </div>
                  <div className="field-row field-row--wide">
                    <label htmlFor="c-form">Asking about</label>
                    <select id="c-form" name="form" defaultValue="">
                      <option value="">Anything</option>
                      <option>Form 1</option><option>Form 2</option><option>Form 3</option><option>Form 4</option>
                      <option>Lower 6</option><option>Upper 6</option><option>Boarding</option><option>Fees</option>
                    </select>
                  </div>
                  <div className="field-row field-row--wide">
                    <label htmlFor="c-message">Your question</label>
                    <textarea id="c-message" name="message" required aria-invalid={!!errors.message} aria-describedby="c-message-help" />
                    <p className={`help${errors.message ? " is-error" : ""}`} id="c-message-help">{errors.message ?? ""}</p>
                  </div>
                </fieldset>
                <div className="form__actions">
                  <button type="submit" className="btn btn--quiet">Write it in WhatsApp</button>
                  <p className="form__status" role="status">{status}</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
