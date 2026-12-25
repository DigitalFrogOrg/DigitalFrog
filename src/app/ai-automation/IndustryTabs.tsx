"use client";
import { useState } from "react";
import { FiZap } from "react-icons/fi";
import type { industries as Industries } from "./data";
import s from "@/styles/automation.module.css";

export default function IndustryTabs({ industries }: { industries: typeof Industries }) {
  const [active, setActive] = useState(industries[0].key);
  const current = industries.find((i) => i.key === active) ?? industries[0];

  return (
    <div className="text-center">
      <div className={s.tabs} role="tablist" aria-label="Industries">
        {industries.map((i) => (
          <button
            key={i.key}
            type="button"
            role="tab"
            id={`tab-${i.key}`}
            aria-selected={active === i.key}
            aria-controls={`panel-${i.key}`}
            className={active === i.key ? s.tabActive : s.tab}
            onClick={() => setActive(i.key)}
          >
            {i.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${current.key}`} aria-labelledby={`tab-${current.key}`}>
        <p className={`${s.lead} ${s.center} ${s.tabIntro}`}>{current.intro}</p>
        <div className={s.useCases}>
          {current.useCases.map((u) => (
            <div className={s.useCase} key={u.title}>
              <div className={s.useCaseIcon} aria-hidden="true">
                <FiZap />
              </div>
              <div>
                <h3 className={s.cardTitle}>{u.title}</h3>
                <p className={s.cardText}>{u.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
