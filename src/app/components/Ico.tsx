// Renders a react-icons/fi icon by name. Names are type-checked against the icon set.
import * as Fi from "react-icons/fi";
import type { FiIconName } from "@/types/content";

export default function Ico({ name, fallback = "FiZap" }: { name?: FiIconName; fallback?: FiIconName }) {
  const C = (name && Fi[name]) || Fi[fallback];
  return <C aria-hidden="true" />;
}
