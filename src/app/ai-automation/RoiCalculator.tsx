"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import s from "@/styles/automation.module.css";

const WEEKS_PER_MONTH = 4.33;

function Field({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className={s.field}>
      <div className={s.fieldHead}>
        <label>{label}</label>
        <span className={s.fieldValue}>{display}</span>
      </div>
      <input
        className={s.range}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function RoiCalculator() {
  const [people, setPeople] = useState(5);
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(30);
  const [share, setShare] = useState(50);

  const r = useMemo(() => {
    const hoursSavedMonth = people * hours * WEEKS_PER_MONTH * (share / 100);
    const monthly = hoursSavedMonth * rate;
    return {
      hoursSavedMonth: Math.round(hoursSavedMonth),
      monthly,
      yearly: monthly * 12,
      fte: hoursSavedMonth / 160,
    };
  }, [people, hours, rate, share]);

  const track = () => {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "roi_cta_click",
      roi_people: people,
      roi_hours: hours,
      roi_rate: rate,
      roi_share: share,
      roi_yearly_savings: Math.round(r.yearly),
    });
  };

  return (
    <div className={s.roi}>
      <div className={s.roiInputs}>
        <Field label="Team members doing repetitive work" value={people} display={String(people)} min={1} max={50} step={1} onChange={setPeople} />
        <Field label="Hours per person per week on repetitive tasks" value={hours} display={`${hours} h`} min={1} max={30} step={1} onChange={setHours} />
        <Field label="Average hourly cost per person" value={rate} display={money(rate)} min={10} max={150} step={5} onChange={setRate} />
        <Field label="Share of that work we could automate" value={share} display={`${share}%`} min={10} max={80} step={5} onChange={setShare} />
      </div>
      <div className={s.roiResult} aria-live="polite">
        <span className={s.roiLabel}>Estimated yearly savings</span>
        <div className={s.roiBig}>{money(r.yearly)}</div>
        <div className={s.roiRow}>
          <div className={s.roiStat}>
            <div className={s.roiStatValue}>{r.hoursSavedMonth.toLocaleString("en-US")} h</div>
            <div className={s.roiLabel}>freed up per month</div>
          </div>
          <div className={s.roiStat}>
            <div className={s.roiStatValue}>{r.fte.toFixed(1)}</div>
            <div className={s.roiLabel}>full-time people&apos;s worth</div>
          </div>
        </div>
        <div>
          <Link href="/contact-us" className={s.btn} onClick={track}>
            Get my free automation audit <FiArrowRight />
          </Link>
        </div>
        <p className={s.roiFine}>
          An estimate based on your inputs, not a guarantee. Your audit gives you real numbers for your processes.
        </p>
      </div>
    </div>
  );
}
