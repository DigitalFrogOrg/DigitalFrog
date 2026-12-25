import { FiPlay } from "react-icons/fi";
import ServicePage from "../components/ServicePage";
import { data } from "./data";

// Metadata is exported from ./layout.js.
export default function Page() {
  return <ServicePage data={data} Icon={FiPlay} />;
}
