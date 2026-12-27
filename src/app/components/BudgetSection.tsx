"use client";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { FiCheck, FiPaperclip, FiArrowRight, FiPhone, FiMail, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { submitLead } from "@/lib/leads";
import q from "@/styles/quote.module.css";

/* Quick-quote lead form shown near the bottom of most pages.
   Payload field names (fullName, email, projectType, timeline, nda, file)
   are unchanged so the existing backend endpoint keeps working. */

const SERVICE_GROUPS = [
  {
    label: "AI & Automation",
    options: ["AI Agents & Automation", "AI & ML Development", "AI App Development", "DevOps & MLOps"],
  },
  {
    label: "Apps & Software",
    options: [
      "iOS App Development",
      "Android App Development",
      "Cross-Platform App",
      "Web App Development",
      "Custom Software / SaaS",
      "MVP Development",
      "Project Rescue (finish & launch)",
    ],
  },
  {
    label: "Design",
    options: ["UI/UX Design", "Website Design", "Branding & Identity", "UX Audit Sprint"],
  },
  {
    label: "Growth Marketing",
    options: ["AI Marketing", "SEO Services", "PPC & Paid Ads", "Social Media Marketing", "Digital Marketing"],
  },
  {
    label: "Other",
    options: ["Support & Maintenance", "AR & VR", "Blockchain", "Consulting / Not sure yet"],
  },
];

const TIMELINES = ["As soon as possible", "Within 1–3 months", "In 3–6 months", "Just exploring"];

const PROMISES = [
  "A written estimate with scope, timeline and cost",
  "An NDA before you share details, if you want one",
  "Honest advice, even if we are not the right fit",
  "No obligation and no pushy follow-ups",
];

const MAX_FILE_MB = 10;
const EMPTY = { fullName: "", email: "", projectType: "", timeline: "" };

type Field = keyof typeof EMPTY;
type Errors = Partial<Record<Field | "file", string>>;
type Status = { type: "idle" | "loading" | "success" | "error"; message: string };

const track = (cta: string) => {
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: "quick_quote", cta_type: cta });
  }
};

function BudgetSection() {
  const [form, setForm] = useState(EMPTY);
  const [nda, setNda] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const fileRef = useRef<HTMLInputElement>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = e.target.name as Field;
    const { value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setErrors((er) => ({ ...er, file: `Please attach a file under ${MAX_FILE_MB} MB.` }));
      e.target.value = "";
      return;
    }
    setErrors((er) => ({ ...er, file: undefined }));
    setFile(f);
  };

  const clearFile = () => {
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const validate = () => {
    const er: Errors = {};
    if (!form.fullName.trim()) er.fullName = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Please enter a valid email.";
    if (!form.projectType) er.projectType = "Please choose a service.";
    if (!form.timeline) er.timeline = "Please choose a timeline.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ type: "loading", message: "" });
    try {
      const payload = new FormData();
      payload.append("fullName", form.fullName.trim());
      payload.append("email", form.email.trim());
      payload.append("projectType", form.projectType);
      payload.append("timeline", form.timeline);
      payload.append("nda", nda ? "Yes" : "No");
      if (file) payload.append("file", file);
      await submitLead(payload);
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", form_name: "quick_quote", service: form.projectType });
      }
      setStatus({
        type: "success",
        message: "Thanks! Your request is in. We read every inquiry personally and will reply by email.",
      });
      setForm(EMPTY);
      setNda(false);
      clearFile();
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong sending your request. Please try again or email info@digitalfrog.com.",
      });
    }
  };

  const loading = status.type === "loading";

  return (
    <section id="getInTouch" className={q.section} aria-labelledby="quick-quote-title">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6">
            <span className={q.eyebrow}>Free project estimate</span>
            <h2 id="quick-quote-title" className={q.h2}>
              Tell us what you are building. <span>We will tell you how.</span>
            </h2>
            <p className={q.lead}>
              Share a few details and we will come back with a recommended approach and a clear
              estimate. We read every inquiry personally.
            </p>
            <ul className={q.promises}>
              {PROMISES.map((p) => (
                <li key={p}>
                  <span className={q.tick} aria-hidden="true">
                    <FiCheck />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className={q.direct}>
              <a href="tel:+13463608407" onClick={() => track("call")}>
                <FiPhone aria-hidden="true" /> +1 (346) 360-8407
              </a>
              <a href="mailto:info@digitalfrog.com" onClick={() => track("email")}>
                <FiMail aria-hidden="true" /> info@digitalfrog.com
              </a>
              <a
                href="https://wa.me/13463608407?text=Hi%20Digital%20Frog%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp")}
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="col-lg-6">
            <form className={q.card} onSubmit={onSubmit} noValidate>
              <h3 className={q.cardTitle}>Get your free estimate</h3>
              <p className={q.cardSub}>Takes under a minute. No obligation.</p>

              <div className={q.grid}>
                <div className={q.field}>
                  <label htmlFor="qq-name">Full name</label>
                  <input
                    id="qq-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Smith"
                    value={form.fullName}
                    onChange={onChange}
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? "qq-name-err" : undefined}
                  />
                  {errors.fullName && <span id="qq-name-err" className={q.err}>{errors.fullName}</span>}
                </div>
                <div className={q.field}>
                  <label htmlFor="qq-email">Work email</label>
                  <input
                    id="qq-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={onChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "qq-email-err" : undefined}
                  />
                  {errors.email && <span id="qq-email-err" className={q.err}>{errors.email}</span>}
                </div>
                <div className={q.field}>
                  <label htmlFor="qq-service">What do you need?</label>
                  <select
                    id="qq-service"
                    name="projectType"
                    value={form.projectType}
                    onChange={onChange}
                    aria-invalid={!!errors.projectType}
                    aria-describedby={errors.projectType ? "qq-service-err" : undefined}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_GROUPS.map((g) => (
                      <optgroup key={g.label} label={g.label}>
                        {g.options.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {errors.projectType && <span id="qq-service-err" className={q.err}>{errors.projectType}</span>}
                </div>
                <div className={q.field}>
                  <label htmlFor="qq-timeline">When do you want to start?</label>
                  <select
                    id="qq-timeline"
                    name="timeline"
                    value={form.timeline}
                    onChange={onChange}
                    aria-invalid={!!errors.timeline}
                    aria-describedby={errors.timeline ? "qq-timeline-err" : undefined}
                  >
                    <option value="">Select a timeline</option>
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.timeline && <span id="qq-timeline-err" className={q.err}>{errors.timeline}</span>}
                </div>
              </div>

              <div className={q.extras}>
                <label className={q.check}>
                  <input type="checkbox" checked={nda} onChange={(e) => setNda(e.target.checked)} />
                  <span>Sign an NDA first</span>
                </label>
                <input ref={fileRef} type="file" onChange={onFile} hidden id="qq-file" />
                {file ? (
                  <span className={q.fileChip}>
                    <FiPaperclip aria-hidden="true" />
                    <span className={q.fileName}>{file.name}</span>
                    <button type="button" onClick={clearFile} aria-label="Remove attachment">
                      <FiX />
                    </button>
                  </span>
                ) : (
                  <label htmlFor="qq-file" className={q.attach}>
                    <FiPaperclip aria-hidden="true" /> Attach a brief (optional)
                  </label>
                )}
              </div>
              {errors.file && <span className={q.err}>{errors.file}</span>}

              <button type="submit" className={q.submit} disabled={loading}>
                {loading ? "Sending…" : "Get my free estimate"}
                {!loading && <FiArrowRight aria-hidden="true" />}
              </button>

              <div aria-live="polite">
                {status.message && (
                  <p className={status.type === "success" ? q.ok : q.fail}>{status.message}</p>
                )}
              </div>

              <p className={q.legal}>
                By sending this form you agree that we may contact you about your inquiry, as described in
                our <Link href="/privacy-policy">Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BudgetSection;
