import React, { useEffect, useRef, useState } from "react";

export default function DonationBackground() {
  const holder = useRef(null);
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    let visible = false;
    let cancelled = false;
    const synchronize = () => {
      const element = video.current;
      if (!element) return;
      if (!visible || document.hidden || pausedByUser || reduced || navigator.connection?.saveData) {
        element.pause();
        return;
      }
      // Attach the source only when this section is near the viewport.
      if (!element.getAttribute("src")) element.src = "assets/client-update/donation-background.mp4";
      element.play().catch(() => { if (!cancelled) setPlaying(false); });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; synchronize(); }, { rootMargin: "100px" });
    if (holder.current) observer.observe(holder.current);
    document.addEventListener("visibilitychange", synchronize);
    return () => { cancelled = true; observer.disconnect(); document.removeEventListener("visibilitychange", synchronize); video.current?.pause(); };
  }, [pausedByUser, reduced]);

  return (
    <>
      <div className="donation-background" ref={holder} aria-hidden="true">
        <video ref={video} muted loop playsInline preload="none" poster="assets/client-update/donation-poster.jpg" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      </div>
      {!reduced && <button type="button" className="donation-motion-control" onClick={() => {
        if (playing) { setPausedByUser(true); video.current?.pause(); }
        else {
          setPausedByUser(false);
          if (video.current && !video.current.getAttribute("src")) video.current.src = "assets/client-update/donation-background.mp4";
          video.current?.play().catch(() => setPlaying(false));
        }
      }} aria-label={playing ? "Pause donation background video" : "Play donation background video"}>{playing ? "Ⅱ Pause background" : "▶ Play background"}</button>}
    </>
  );
}
