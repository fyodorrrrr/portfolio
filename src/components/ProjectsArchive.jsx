"use client";

import { useState } from "react";
import { ProjectCard } from "./Projects";
import { useScrollSpy } from "./useScrollSpy";

const cardId = (slug) => `project-${slug}`;

function ProjectsIndexView({ items }) {
  const [activeSlug] = useScrollSpy(".project-card", items[0]?.slug ?? "");

  return (
    <div className="split projects-archive-split">
      <div className="pin-col">
        <nav aria-label="All projects" className="pin-index">
          <ol>
            {items.map((project) => (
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
      </div>

      <div className="projects-cards">
        {items.map((project) => (
          <ProjectCard
            project={project}
            key={project.slug}
            sizes="(max-width: 900px) 92vw, 50vw"
            autoplayVideo
            frameless
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectsArchive({ items }) {
  const [view, setView] = useState("grid");

  return (
    <div className="projects-archive">
      <div className="projects-archive-toolbar">
        <div className="credentials-view-toggle projects-archive-toggle" role="group" aria-label="Project layout">
          {[
            { value: "grid", label: "Grid" },
            { value: "index", label: "Index" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={view === option.value}
              onClick={() => setView(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {view === "index" ? (
        <ProjectsIndexView items={items} />
      ) : (
        <div className="projects-archive-grid">
          {items.map((project) => (
            <ProjectCard
              project={project}
              key={project.slug}
              includeId={false}
              sizes="(max-width: 780px) 92vw, 44vw"
              autoplayVideo
              frameless
            />
          ))}
        </div>
      )}
    </div>
  );
}
