// Section heading used across service and top-level pages.
// `heading` is trusted HTML from our own data: wrap the accent part in <span>.
import s from "@/styles/service.module.css";

export default function SectionHead({
  eyebrow,
  heading,
  text,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  heading: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${s.head} ${center ? s.center : ""}`}>
      {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
      <h2 className={s.h2} style={light ? { color: "#fff" } : undefined} dangerouslySetInnerHTML={{ __html: heading }} />
      {text && <p className={s.lead}>{text}</p>}
    </div>
  );
}
