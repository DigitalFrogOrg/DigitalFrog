"use client";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { FiAlertCircle, FiArrowRight, FiCheckCircle, FiPaperclip, FiX } from "react-icons/fi";
import { submitLead } from "@/lib/leads";
import c from "@/styles/contact.module.css";

// Budget brackets are options for the visitor to pick, not pricing claims.
const BUDGETS = ["Under $10k", "$10k–$25k", "$25k–$50k", "$50k–$100k", "$100k+", "Not sure yet"];

const SERVICES = [
  "AI & Automation",
  "AI / ML development",
  "Mobile app (iOS / Android)",
  "Cross-platform app",
  "Web app",
  "MVP development",
  "Custom software",
  "Project rescue (finish & launch)",
  "UI/UX design",
  "Consulting",
  "Support & maintenance",
  "Something else / not sure",
];

const TIMELINES = ["As soon as possible", "Within 1–3 months", "In 3–6 months", "Just exploring"];

const MAX_FILE_MB = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = {
  fullName: "",
  email: "",
  phoneNumber: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

type Values = typeof EMPTY;
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.fullName.trim()) e.fullName = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phoneNumber.trim() && !/^[+()\-.\s\d]{6,}$/.test(v.phoneNumber.trim()))
    e.phoneNumber = "Please enter a valid phone number, or leave it blank.";
  if (!v.budget) e.budget = "Please choose a budget range. “Not sure yet” is fine.";
  if (!v.message.trim()) e.message = "Please tell us a little about your project.";
  return e;
}

const ORDER: Field[] = ["fullName", "email", "phoneNumber", "budget", "message"];

function Err({ errors, name }: { errors: Errors; name: Field }) {
  return errors[name] ? (
    <p id={`cf-${name}-error`} className={c.error}>
      <FiAlertCircle aria-hidden="true" /> {errors[name]}
    </p>
  ) : null;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (e: ChangeEvent<FieldEl>) => {
    const name = e.target.name as Field;
    const { value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`That file is larger than ${MAX_FILE_MB} MB. Please attach a smaller file or share a link in your message.`);
      setFile(null);
      e.target.value = "";
      return;
    }
    setFileError("");
    setFile(f);
  };

  const clearFile = () => {
    setFile(null);
    setFileError("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<FieldEl>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("loading");
    try {
      const payload = new FormData();
      // Original fields: keep names unchanged for the API.
      payload.append("fullName", values.fullName.trim());
      payload.append("email", values.email.trim());
      payload.append("phoneNumber", values.phoneNumber.trim());
      payload.append("budget", values.budget);
      if (file) payload.append("file", file);
      // Extra context fields.
      payload.append("company", values.company.trim());
      payload.append("service", values.service);
      payload.append("timeline", values.timeline);
      payload.append("message", values.message.trim());

      await submitLead(payload);
      setStatus("success");
      setValues(EMPTY);
      clearFile();
    } catch {
      setStatus("error");
    }
  };

  const fieldProps = (name: Field) => ({
    id: `cf-${name}`,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? ("true" as const) : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
    className: `${c.input} ${errors[name] ? c.invalid : ""}`,
  });

  if (status === "success") {
    return (
      <div className={c.formCard}>
        <div className={c.success} role="status" aria-live="polite">
          <span className={c.successIcon}>
            <FiCheckCircle aria-hidden="true" />
          </span>
          <h2>Thanks, your message is on its way</h2>
          <p>
            We review every inquiry personally and reply as soon as we can. If it is urgent, call us on{" "}
            <a href="tel:+13463608407">+1 (346) 360-8407</a> or email <a href="mailto:info@digitalfrog.com">info@digitalfrog.com</a>.
          </p>
          <button type="button" className={c.linkBtn} onClick={() => setStatus("idle")}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div className={c.formCard}>
      <div className={c.formHead}>
        <h2>Tell us about your project</h2>
        <p>
          Fields marked <span className={c.req}>*</span> are required. Prefer email? Write to{" "}
          <a href="mailto:info@digitalfrog.com">info@digitalfrog.com</a>.
        </p>
      </div>

      {status === "error" && (
        <div className={c.alert} role="alert">
          <FiAlertCircle aria-hidden="true" />
          <div>
            <strong>Your message could not be sent.</strong> Please try again in a moment, or email us directly at{" "}
            <a href="mailto:info@digitalfrog.com">info@digitalfrog.com</a>.
          </div>
        </div>
      )}
      {errorCount > 0 && (
        <div className={c.alert} role="alert">
          <FiAlertCircle aria-hidden="true" />
          <div>
            Please fix {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
          </div>
        </div>
      )}

      <form ref={formRef} onSubmit={onSubmit} noValidate className={c.form}>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="cf-fullName" className={c.label}>
              Full name <span className={c.req} aria-hidden="true">*</span>
            </label>
            <input type="text" autoComplete="name" required {...fieldProps("fullName")} />
            <Err errors={errors} name="fullName" />
          </div>
          <div className="col-md-6">
            <label htmlFor="cf-email" className={c.label}>
              Work email <span className={c.req} aria-hidden="true">*</span>
            </label>
            <input type="email" autoComplete="email" inputMode="email" required {...fieldProps("email")} />
            <Err errors={errors} name="email" />
          </div>
          <div className="col-md-6">
            <label htmlFor="cf-phoneNumber" className={c.label}>
              Phone <span className={c.opt}>(optional)</span>
            </label>
            <input type="tel" autoComplete="tel" {...fieldProps("phoneNumber")} />
            <Err errors={errors} name="phoneNumber" />
          </div>
          <div className="col-md-6">
            <label htmlFor="cf-company" className={c.label}>
              Company <span className={c.opt}>(optional)</span>
            </label>
            <input type="text" autoComplete="organization" {...fieldProps("company")} />
          </div>
          <div className="col-md-6">
            <label htmlFor="cf-service" className={c.label}>
              What do you need help with?
            </label>
            <select {...fieldProps("service")}>
              <option value="">Select a service</option>
              {SERVICES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label htmlFor="cf-budget" className={c.label}>
              Estimated budget <span className={c.req} aria-hidden="true">*</span>
            </label>
            <select required {...fieldProps("budget")}>
              <option value="">Select a range</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <Err errors={errors} name="budget" />
          </div>
          <div className="col-12">
            <fieldset className={c.fieldset}>
              <legend className={c.label}>When would you like to start?</legend>
              <div className={c.chips}>
                {TIMELINES.map((t) => (
                  <label key={t} className={`${c.chip} ${values.timeline === t ? c.chipOn : ""}`}>
                    <input type="radio" name="timeline" value={t} checked={values.timeline === t} onChange={onChange} />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="col-12">
            <label htmlFor="cf-message" className={c.label}>
              Project details <span className={c.req} aria-hidden="true">*</span>
            </label>
            <textarea
              rows={5}
              required
              placeholder="What are you building, who is it for, and where are you today?"
              {...fieldProps("message")}
            />
            <Err errors={errors} name="message" />
          </div>
          <div className="col-12">
            <span className={c.label} id="cf-file-label">
              Attachment <span className={c.opt}>(optional brief, spec or wireframes, up to {MAX_FILE_MB} MB)</span>
            </span>
            <div className={c.file}>
              <input
                ref={fileRef}
                id="cf-file"
                type="file"
                className={c.fileInput}
                onChange={onFile}
                aria-labelledby="cf-file-label"
                aria-describedby={fileError ? "cf-file-error" : undefined}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.zip"
              />
              <label htmlFor="cf-file" className={c.fileBtn}>
                <FiPaperclip aria-hidden="true" /> {file ? "Replace file" : "Attach a file"}
              </label>
              {file && (
                <span className={c.fileName}>
                  {file.name}
                  <button type="button" onClick={clearFile} aria-label={`Remove ${file.name}`}>
                    <FiX aria-hidden="true" />
                  </button>
                </span>
              )}
            </div>
            {fileError && (
              <p id="cf-file-error" className={c.error}>
                <FiAlertCircle aria-hidden="true" /> {fileError}
              </p>
            )}
          </div>
        </div>

        <div className={c.submitRow}>
          <button type="submit" className={c.submit} disabled={status === "loading"} aria-busy={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send message"} {status !== "loading" && <FiArrowRight aria-hidden="true" />}
          </button>
          <p className={c.consent}>
            By sending this form you agree that we may use your details to reply to your inquiry, as described in our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>
        </div>
      </form>
    </div>
  );
}
