import { FiZap } from "react-icons/fi";
import ServicePage from "../components/ServicePage";
import { pageMeta } from "@/config/seo";
import { data } from "./data";

export const metadata = pageMeta("/mvp-development");

export default function Page() {
  return <ServicePage data={data} Icon={FiZap} />;
}
