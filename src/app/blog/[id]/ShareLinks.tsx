"use client";

import { useState } from "react";
import { FiLinkedin, FiTwitter, FiLink, FiCheck } from "react-icons/fi";
import b from "@/styles/blog.module.css";

export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  return (
    <div className={b.share}>
      <span className={b.shareLabel}>Share</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
      >
        <FiLinkedin />
      </a>
      <a href={`https://x.com/intent/post?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
        <FiTwitter />
      </a>
      <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"}>
        {copied ? <FiCheck /> : <FiLink />}
      </button>
      <span className={b.copied} aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
