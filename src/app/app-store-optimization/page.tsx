import { FiSmartphone } from "react-icons/fi";
import ServicePage from "../components/ServicePage";
import { pageMeta } from "@/config/seo";
import { data } from "./data";

export const metadata = pageMeta("/app-store-optimization");

export default function Page() {
  return <ServicePage data={data} Icon={FiSmartphone} />;
}
