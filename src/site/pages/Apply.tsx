import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { PageHead, useTitle } from "../parts";
import { submitApplication, type ApplicationPayload } from "../../lib/api";
import { intakeYear } from "../data/school";

// The values the dashboard already reads: keep them as they are.
const FORM_LEVELS = ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5 (Lower 6th)", "Form 6 (Upper 6th)"];
const STREAMS = ["Pure Sciences", "Business Sciences", "Humanities", "Undecided"];
const TERMS = [1, 2, 3].map((t) => `Term ${t} ${intakeYear}`);
const RELATIONSHIPS = ["Mother", "Father", "Legal guardian", "Grandparent", "Other"];

type Values = Record<keyof ApplicationPayload, string>;
const EMPTY: Values = {
  first_name: "", last_name: "", dob: "", gender: "", nationality: "", id_number: "",
  form_level: "", stream: "", prev_school: "", prev_grade: "", start_term: TERMS[0], additional_needs: "",
  guardian_name: "", relationship: "", guardian_phone: "", guardian_alt: "", guardian_email: "", address: "",
};

const STEPS = [
  { title: "Your child", required: ["first_name", "last_name", "dob", "gender"] },
  { title: "Their school", required: ["form_level", "prev_school", "start_term"] },
  { title: "A parent or guardian", required: ["guardian_name", "relationship", "guardian_phone", "address"] },
  { title: "Check and send", required: [] },
] as const;

const MESSAGES: Partial<Record<keyof Values, string>> = {
  first_name: "Write your child’s first name.", last_name: "Write your child’s surname.", dob: "Choose their date of birth.",
  gender: "Choose one.", form_level: "Choose the form they are joining.", prev_school: "Write the school they come from.",
  start_term: "Choose the term they start.", guardian_name: "Write the parent’s or guardian’s name.", relationship: "Choose one.",
  guardian_phone: "Write a phone number the office can call.", address: "Write the home address.",
};

export default function Apply() {
  useTitle(`Apply for ${intakeYear}`);
  const [v, setV] = useState<Values>(EMPTY);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState("");
  const [done, setDone] = useState<{ id: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((o) => ({ ...o, [k]: e.target.value }));

  const check = () => {
    const next: typeof errors = {};
    for (const k of STEPS[step].required) if (!v[k as keyof Values].trim()) next[k as keyof Values] = MESSAGES[k as keyof Values];
    if (step === 2 && v.guardian_email && !/^\S+@\S+\.\S+$/.test(v.guardian_email)) next.guardian_email = "That email looks incomplete. Write it as name@example.com, or leave it empty.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    return !first;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) { if (check()) { setStep(step + 1); window.scrollTo({ top: 0 }); } return; }
    setBusy(true); setSendError("");
    try {
      const payload = Object.fromEntries(Object.entries(v).map(([k, val]) => [k, val.trim()])) as unknown as ApplicationPayload;
      if (!v.form_level.includes("Lower") && !v.form_level.includes("Upper")) payload.stream = "";
      const res = await submitApplication(payload);
      setDone({ id: res.id });
      window.scrollTo({ top: 0 });
    } catch (err: any) {
      setSendError(`The application did not go through (${err?.message ?? "no connection"}). Nothing was lost: press send again, or call the office.`);
    } finally { setBusy(false); }
  };

  if (done) {
    return (
      <section className="page-head">
        <div className="container">
          <div className="done">
            <h1>Application received for {v.first_name} {v.last_name}.</h1>
            <p className="lead">Your reference is {done.id.slice(0, 8).toUpperCase()}. The admissions office will call {v.guardian_phone} about the registration fee.</p>
            <p><Link className="link" to="/admissions#uniform">Meanwhile, the uniform list</Link></p>
          </div>
        </div>
      </section>
    );
  }

  const field = (k: keyof Values, label: string, input: React.ReactNode, opts: { wide?: boolean; help?: string } = {}) => (
    <div className={`field-row${opts.wide ? " field-row--wide" : ""}`}>
      <label htmlFor={`a-${k}`}>{label}</label>
      {input}
      <p className={`help${errors[k] ? " is-error" : ""}`} id={`a-${k}-help`}>{errors[k] ?? opts.help ?? ""}</p>
    </div>
  );
  const text = (k: keyof Values, auto?: string, type = "text") => (
    <input id={`a-${k}`} name={k} type={type} value={v[k]} onChange={set(k)} autoComplete={auto} aria-invalid={!!errors[k]} aria-describedby={`a-${k}-help`} />
  );
  const choose = (k: keyof Values, options: string[]) => (
    <select id={`a-${k}`} name={k} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={`a-${k}-help`}>
      <option value="">Choose…</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
  const aLevel = v.form_level.includes("Lower") || v.form_level.includes("Upper");

  return (
    <>
      <PageHead title={`Apply for ${intakeYear}.`} lead="Three short steps, then check and send. It goes straight to the admissions office." />
      <section className="section--s">
        <div className="container">
          <div className="grid split">
            <div className="split__head">
              <ol className="progress" aria-label="Steps">
                {STEPS.map((s, i) => <li key={s.title} aria-current={i === step ? "step" : undefined}>{i + 1}. {s.title}</li>)}
              </ol>
            </div>
            <form ref={formRef} className="form split__body" onSubmit={submit} noValidate>
              {step === 0 && (
                <fieldset>
                  <legend>Your child</legend>
                  {field("first_name", "First name", text("first_name", "off"))}
                  {field("last_name", "Surname", text("last_name", "off"))}
                  {field("dob", "Date of birth", text("dob", "off", "date"))}
                  {field("gender", "Gender", choose("gender", ["Female", "Male"]))}
                  {field("id_number", "Birth certificate or ID number", text("id_number", "off"), { help: "If you have it." })}
                  {field("nationality", "Nationality", text("nationality", "off"))}
                </fieldset>
              )}
              {step === 1 && (
                <fieldset>
                  <legend>Their school</legend>
                  {field("form_level", "Joining", choose("form_level", FORM_LEVELS))}
                  {field("start_term", "Starting", choose("start_term", TERMS))}
                  {aLevel && field("stream", "A Level stream", choose("stream", STREAMS), { wide: true })}
                  {field("prev_school", "Last school", text("prev_school", "off"))}
                  {field("prev_grade", "Last grade or form", text("prev_grade", "off"))}
                  {field("additional_needs", "Anything the school should know", <textarea id="a-additional_needs" name="additional_needs" value={v.additional_needs} onChange={set("additional_needs")} aria-describedby="a-additional_needs-help" />, { wide: true, help: "Health, learning support or anything else. Optional." })}
                </fieldset>
              )}
              {step === 2 && (
                <fieldset>
                  <legend>A parent or guardian</legend>
                  {field("guardian_name", "Full name", text("guardian_name", "name"))}
                  {field("relationship", "Relationship", choose("relationship", RELATIONSHIPS))}
                  {field("guardian_phone", "Phone number", text("guardian_phone", "tel", "tel"))}
                  {field("guardian_alt", "Another number", text("guardian_alt", "tel", "tel"), { help: "Optional." })}
                  {field("guardian_email", "Email", text("guardian_email", "email", "email"), { help: "Optional." })}
                  {field("address", "Home address", text("address", "street-address"), { wide: true })}
                </fieldset>
              )}
              {step === 3 && (
                <div className="review">
                  {[
                    ["Your child", [["Name", `${v.first_name} ${v.last_name}`], ["Date of birth", v.dob], ["Gender", v.gender], ["Birth certificate or ID", v.id_number], ["Nationality", v.nationality]]],
                    ["Their school", [["Joining", v.form_level], ["Starting", v.start_term], ...(aLevel ? [["Stream", v.stream]] : []), ["Last school", v.prev_school], ["Last grade", v.prev_grade], ["Notes", v.additional_needs]]],
                    ["A parent or guardian", [["Name", v.guardian_name], ["Relationship", v.relationship], ["Phone", v.guardian_phone], ["Another number", v.guardian_alt], ["Email", v.guardian_email], ["Address", v.address]]],
                  ].map(([title, rows], i) => (
                    <div key={title as string}>
                      <h3>{title as string}</h3>
                      <dl className="facts">
                        {(rows as string[][]).filter(([, val]) => val).map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}
                      </dl>
                      <button type="button" className="link" style={{ background: "none", border: 0, padding: 0, marginTop: "var(--space-sm)", cursor: "pointer" }} onClick={() => setStep(i)}>Change {(title as string).toLowerCase()}</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="form__actions">
                <button type="submit" className="btn" disabled={busy} aria-busy={busy}>
                  {step < 3 ? "Next" : busy ? "Sending…" : "Send the application"}
                </button>
                {step > 0 && <button type="button" className="btn btn--quiet" onClick={() => { setErrors({}); setStep(step - 1); }} disabled={busy}>Back</button>}
                <p className={`form__status${sendError ? " is-error" : ""}`} role="status">{sendError}</p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
