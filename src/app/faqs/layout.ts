import { pageMeta } from "@/config/seo";

export const metadata = pageMeta("/faqs");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
