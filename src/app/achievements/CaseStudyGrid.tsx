"use client";

// Filterable case-study grid for /achievements. Filters by service and by industry.
import { useMemo, useState } from "react";
import Link from "next/link";
import type { CaseStudy } from "@/types/content";
import { FiArrowRight } from "react-icons/fi";
import s from "@/styles/service.module.css";
import w from "@/styles/work.module.css";

const ALL = "All";

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={w.filterRow} role="group" aria-label={`Filter by ${label.toLowerCase()}`}>
      <span className={w.filterLabel}>{label}</span>
      <div className={w.chips}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={`${w.chipBtn} ${value === o ? w.chipOn : ""}`}
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
  const services = useMemo(() => [ALL, ...new Set(studies.flatMap((c) => c.services))], [studies]);
  const industries = useMemo(() => [ALL, ...new Set(studies.map((c) => c.industry).filter((i) => i !== undefined))], [studies]);
  const [service, setService] = useState(ALL);
  const [industry, setIndustry] = useState(ALL);

  const shown = studies.filter(
    (c) => (service === ALL || c.services.includes(service)) && (industry === ALL || c.industry === industry)
  );

  return (
    <>
      <div className={w.filters}>
        <Chips label="Service" options={services} value={service} onChange={setService} />
        <Chips label="Industry" options={industries} value={industry} onChange={setIndustry} />
      </div>

      <p className={w.count} aria-live="polite">
        Showing {shown.length} of {studies.length} case studies
      </p>

      {shown.length > 0 ? (
        <div className="row g-4">
          {shown.map((c) => (
            <div className="col-md-6 col-lg-4" key={c.slug}>
              <Link href={`/case-studies/${c.slug}`} className={`${s.work} ${w.study}`}>
                <div className={s.workImg}>
                  <img src={c.cover} alt={`${c.name} project`} loading="lazy" />
                </div>
                <div className={`${s.workBody} ${w.studyBody}`}>
                  <span>
                    {c.industry} · {c.platform}
                  </span>
                  <h3>{c.name}</h3>
                  {!!c.deliverables?.length && (
                    <ul className={w.deliv}>
                      {c.deliverables.slice(0, 3).map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}
                  <em>
                    Read case study <FiArrowRight />
                  </em>
                </div>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className={w.empty}>
          <p>No case studies match this combination yet.</p>
          <button
            type="button"
            className={s.btnGhost}
            onClick={() => {
              setService(ALL);
              setIndustry(ALL);
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
