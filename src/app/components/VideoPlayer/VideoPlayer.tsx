"use client";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { FaPlay } from "react-icons/fa";
import VideoModal, { REEL_SRC } from "./VideoModal";

const VideoPlayer = () => {
  const previewRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [screenWidth, setScreenWidth] = useState(0);
  const [videoSize, setVideoSize] = useState({ width: "26vw", height: "36vh" });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Desktop: the preview grows as the page scrolls.
  useEffect(() => {
    const handleScroll = () => {
      const grow = window.scrollY / 10;
      setVideoSize({
        width: `${Math.min(26 + grow, 100)}vw`,
        height: `${Math.min(36 + grow, 100)}vh`,
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // React sets `muted` as a property, not an attribute, so the static HTML
  // lacks it and iOS refuses to autoplay. Force it and start the preview.
  useEffect(() => {
    const v = previewRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.play().catch(() => {});
  }, []);

  const openReel = () => {
    // Lets GTM/GA4 measure showreel engagement.
    window.dataLayer?.push({ event: "video_play", video_title: "Digital Frog showreel", video_location: "home" });
    previewRef.current?.pause();
    // Mount the modal synchronously so play() runs inside the tap gesture;
    // iOS then allows playback with sound.
    flushSync(() => setShowVideoModal(true));
    const v = modalVideoRef.current;
    v?.play().catch(() => {
      // Sound refused (e.g. Low Power Mode): play muted; the modal then
      // shows a "Tap for sound" button.
      v.muted = true;
      v.play().catch(() => {});
    });
  };

  const closeReel = useCallback(() => {
    setShowVideoModal(false);
    previewRef.current?.play().catch(() => {});
  }, []);

  const handleCursorHover = (isHovering: boolean) => {
    const cursorDiv = document.querySelector<HTMLElement>(".video-cursor");
    if (cursorDiv) cursorDiv.style.opacity = isHovering ? "1" : "0";
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    setCursorPosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <>
      <div
        className="main-video-banner"
        role="button"
        tabIndex={0}
        aria-label="Play the Digital Frog showreel"
        onClick={openReel}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openReel();
          }
        }}
        style={{ overflow: "hidden", position: "relative", cursor: "none" }}
        onMouseEnter={() => handleCursorHover(true)}
        onMouseLeave={() => handleCursorHover(false)}
        onMouseMove={handleMouseMove}
      >
        <video
          ref={previewRef}
          src={REEL_SRC}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          style={{
            width: screenWidth < 480 ? "100%" : videoSize.width,
            height: screenWidth < 480 ? "" : videoSize.height,
            objectFit: "cover",
            transition: "width 0.2s, height 0.2s",
            pointerEvents: "none",
          }}
        />
        {/* Touch screens have no hover cursor: show a visible play badge. */}
        <span className="video-play-badge" aria-hidden="true">
          <FaPlay /> Play reel
        </span>
        <div
          className="video-cursor"
          aria-hidden="true"
          style={{
            position: "absolute",
            top: cursorPosition.y,
            left: cursorPosition.x,
            transform: "translate(-50%, -50%)",
            height: "100px",
            width: "100px",
            backgroundColor: "#2b90c3",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0,
            transition: "opacity 0.3s",
            borderRadius: "50%",
            cursor: "none",
          }}
        >
          Play Reel
        </div>
      </div>
      {showVideoModal && <VideoModal closeVideo={closeReel} videoRef={modalVideoRef} />}
    </>
  );
};

export default VideoPlayer;
