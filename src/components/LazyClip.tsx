"use client";
import "@/styles/lazy-clip.css";

import { useEffect, useRef, useState } from "react";

type LazyClipProps = {
  src: string;
  label: string;
  width: number;
  height: number;
  className?: string;
};

/**
 * A short muted clip that loads only when it scrolls into view, plays while
 * visible, and always offers a visible pause button. Visitors who prefer
 * reduced motion get a still first frame and a play button instead.
 */
export function LazyClip({ src, label, width, height, className }: LazyClipProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          if (!paused && !reduced) void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35, rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused, reduced]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setPaused(false);
      void video.play().catch(() => undefined);
    } else {
      setPaused(true);
      video.pause();
    }
  }

  return (
    <div className={`lazy-clip ${className ?? ""}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <video
        aria-label={label}
        loop
        muted
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        playsInline
        preload={loaded ? "metadata" : "none"}
        ref={ref}
        src={loaded ? src : undefined}
      />
      <button
        aria-label={`${playing ? "Pause" : "Play"} video: ${label}`}
        className="lazy-clip-toggle"
        onClick={toggle}
        type="button"
      >
        <span aria-hidden>{playing ? "Pause" : "Play"}</span>
      </button>
    </div>
  );
}
