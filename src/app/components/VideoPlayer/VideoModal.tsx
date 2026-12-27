"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { FaTimes } from "react-icons/fa";
import { FiVolume2 } from "react-icons/fi";

export const REEL_SRC = "/path/DigitalFrog-Showreel.mp4";

/**
 * Full-screen showreel player.
 *
 * The parent mounts this synchronously inside the tap handler and calls
 * play() on `videoRef` there, so iOS treats playback as user-initiated and
 * allows sound. If sound is still refused (e.g. Low Power Mode), the modal
 * falls back to muted playback and shows a "Tap for sound" button.
 */
export default function VideoModal({
  closeVideo,
  videoRef,
}: {
  closeVideo: () => void;
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mutedFallback, setMutedFallback] = useState(false);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKey);

    // Safety net: if the parent's play() did not start playback, try again
    // with sound, then muted.
    const v = videoRef.current;
    if (v && v.paused) {
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      prev?.focus?.({ preventScroll: true });
    };
  }, [closeVideo, videoRef]);

  const unmute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.volume = 0.5;
    v.play().catch(() => {});
  };

  return (
    <div
      className="videoModal"
      role="dialog"
      aria-modal="true"
      aria-label="Digital Frog showreel"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeVideo();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="videoModal-close"
        onClick={closeVideo}
        aria-label="Close video"
      >
        <FaTimes aria-hidden="true" />
      </button>
      <video
        ref={videoRef}
        src={REEL_SRC}
        controls
        playsInline
        loop
        preload="auto"
        className="videoModal-video"
        onVolumeChange={(e) => setMutedFallback(e.currentTarget.muted)}
        onLoadedMetadata={(e) => {
          e.currentTarget.volume = 0.5;
        }}
      />
      {mutedFallback && (
        <button type="button" className="videoModal-unmute" onClick={unmute}>
          <FiVolume2 aria-hidden="true" /> Tap for sound
        </button>
      )}
    </div>
  );
}
