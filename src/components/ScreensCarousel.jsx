"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";

function VideoSlide({ slide, title }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="screens-video-wrap">
      <video
        ref={videoRef}
        src={slide.src}
        poster={slide.poster}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
        aria-label={slide.alt ?? `${title} demo video`}
        className="screens-video"
      />
      <button
        type="button"
        className="screens-video-toggle"
        onClick={toggle}
        aria-label={playing ? "Pause demo video" : "Play demo video"}
      >
        {playing ? (
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3.2" height="11" rx="1" />
            <rect x="9.3" y="2.5" width="3.2" height="11" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4.5 2.7a.75.75 0 0 1 1.13-.65l8 5.3a.75.75 0 0 1 0 1.3l-8 5.3A.75.75 0 0 1 4.5 13.3V2.7Z" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default function ScreensCarousel({ title, slides }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const updateIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const panels = Array.from(track.children);
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closest = 0;
    let closestDistance = Infinity;
    panels.forEach((panel, i) => {
      const rect = panel.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = i;
      }
    });
    setIndex(closest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateIndex);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    const observer = new ResizeObserver(updateIndex);
    observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [updateIndex]);

  const goTo = (target) => {
    const track = trackRef.current;
    const panel = track?.children[target];
    if (!panel) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: panel.offsetLeft - track.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
  };

  const multiple = slides.length > 1;

  return (
    <div className="screens-carousel" role="region" aria-roledescription="carousel" aria-label={`${title} screenshots`}>
      <div className="screens-track" ref={trackRef}>
        {slides.map((slide, i) => (
          <div
            className="plate screens-panel"
            style={{ aspectRatio: slide.width && slide.height ? slide.width / slide.height : 2 }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            key={slide.src ?? "placeholder"}
          >
            {slide.src ? (
              slide.type === "video" ? (
                <VideoSlide slide={slide} title={title} />
              ) : (
                <Image
                  src={slide.src}
                  alt={slide.alt ?? `${title} screenshot ${i + 1} of ${slides.length}`}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 832px) calc(100vw - 2rem), 48rem"
                  priority={i === 0}
                />
              )
            ) : (
              <div className="plate-placeholder mono">{title}</div>
            )}
          </div>
        ))}
      </div>

      {(multiple || slides[index]?.src) && (
        <div className="screens-nav">
          {multiple && (
            <>
              <button onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous screen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button onClick={() => goTo(index + 1)} disabled={index === slides.length - 1} aria-label="Next screen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <span className="screens-count mono" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </>
          )}
          {slides[index]?.src && (
            <a className="screens-full" href={slides[index].src} target="_blank" rel="noreferrer">
              Open full size ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
