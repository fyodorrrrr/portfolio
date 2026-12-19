"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CurtainLink from "./CurtainLink";
import SectionIntro from "./SectionIntro";
import { useScrollSpy } from "./useScrollSpy";
import { projects } from "@/data/projects";

const cardId = (slug) => `project-${slug}`;

export function ProjectCard({
  project,
  sizes = "(max-width: 900px) 92vw, 62vw",
  includeId = true,
  autoplayVideo = false,
  frameless = false,
  priority = false,
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [conserveData, setConserveData] = useState(false);
  const hasVideo = Boolean(project.video);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection?.saveData);
    if (reduced || saveData) {
      setConserveData(true);
      return;
    }
    if (!autoplayVideo) return;

    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [hasVideo, autoplayVideo]);

  const handleEnter = () => {
    const video = videoRef.current;
    if (!video || autoplayVideo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.then(() => setPlaying(true)).catch(() => {});
    } else {
      setPlaying(true);
    }
  };

  const handleLeave = () => {
    const video = videoRef.current;
    if (autoplayVideo) return;
    setPlaying(false);
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const shot = (
    <div className={frameless ? "project-shot project-shot--plain" : "project-shot"}>
      {project.thumbnail ? (
        <Image
          src={project.thumbnail.src}
          alt={project.title}
          width={project.thumbnail.width}
          height={project.thumbnail.height}
          sizes={sizes}
          quality={85}
          priority={priority}
        />
      ) : (
        <div className="plate-placeholder mono">{project.title}</div>
      )}
      {hasVideo && (
        <video
          ref={videoRef}
          src={project.video}
          poster={project.thumbnail?.src}
          muted
          loop
          playsInline
          preload={conserveData ? "none" : autoplayVideo ? "auto" : "metadata"}
          onPlaying={() => setPlaying(true)}
          aria-hidden="true"
          className={playing ? "project-shot-video is-playing" : "project-shot-video"}
        />
      )}
    </div>
  );

  return (
    <CurtainLink
      href={`/projects/${project.slug}`}
      id={includeId ? cardId(project.slug) : undefined}
      data-spy={includeId ? project.slug : undefined}
      className="project-card"
      aria-label={`View ${project.title} project details`}
      onMouseEnter={hasVideo && !autoplayVideo ? handleEnter : undefined}
      onMouseLeave={hasVideo && !autoplayVideo ? handleLeave : undefined}
    >
      {frameless ? (
        shot
      ) : (
        <div className="project-stage">
          <div className="project-stage-tags">
            {project.tech.slice(0, 3).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          {shot}
        </div>
      )}

      <div className="project-caption">
        <div className="project-caption-top">
          <h3>{project.title}</h3>
          <span className="project-view" aria-hidden="true">
            View project
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 8h10M8 3l5 5-5 5" />
            </svg>
          </span>
        </div>
        <p>{project.caption}</p>
        {frameless && project.labels?.length > 0 && (
          <div className="project-caption-tags">
            {project.labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        )}
      </div>
    </CurtainLink>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const archiveOnly = projects.filter((project) => !project.featured && project.thumbnail);
  const hasMore = featured.length < projects.length;
  const [activeSlug] = useScrollSpy(".project-card", featured[0]?.slug ?? "");

  return (
    <section id="projects" className="entry projects-entry" data-reveal>
      <SectionIntro
        note="A few things I've built across software, AI, and data."
        accent="software, AI & data"
      >
        selected work,
      </SectionIntro>

      <div className="split">
        <div className="pin-col">
          <nav aria-label="Selected work" className="pin-index">
            <ol>
              {featured.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#${cardId(project.slug)}`}
                    aria-current={activeSlug === project.slug ? "true" : undefined}
                    className={activeSlug === project.slug ? "active" : undefined}
                  >
                    {project.shortTitle ?? project.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {hasMore && (
            <div className="projects-more-wrap projects-more-wrap--desktop">
              <CurtainLink href="/projects" className="projects-more">
                <span>View all projects</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </CurtainLink>
            </div>
          )}
        </div>

        <div className="projects-cards">
          {featured.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}

          {hasMore && (
            <div className="projects-more-wrap projects-more-wrap--mobile">
              <CurtainLink href="/projects" className="projects-more">
                <span>View all projects</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </CurtainLink>
            </div>
          )}
        </div>
      </div>
      {archiveOnly.length > 0 && (
        <div
          aria-hidden="true"
          style={{ position: "fixed", width: 0, height: 0, overflow: "hidden", opacity: 0, pointerEvents: "none" }}
        >
          {archiveOnly.map((project) => (
            <Image
              key={project.slug}
              src={project.thumbnail.src}
              alt=""
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              sizes="(max-width: 780px) 92vw, 44vw"
              quality={85}
              loading="eager"
            />
          ))}
        </div>
      )}
    </section>
  );
}
