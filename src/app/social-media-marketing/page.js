import { FiShare2 } from "react-icons/fi";
import ServicePage from "../components/ServicePage";
import { pageMeta } from "@/config/seo";
import { data } from "./data";

export const metadata = pageMeta("/social-media-marketing");

export default function Page() {
  return <ServicePage data={data} Icon={FiShare2} />;
}
