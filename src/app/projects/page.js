import CurtainLink from "@/components/CurtainLink";
import { ProjectCard } from "@/components/Projects";
import { projects } from "@/data/projects";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="project-detail projects-archive-page">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="project-detail-bar case-links">
        <CurtainLink href="/#projects">← Back</CurtainLink>
      </div>

      <main id="main-content" tabIndex={-1}>
        <div className="project-detail-header">
          <h1>Projects</h1>
          <p className="project-detail-desc">All the software, AI, and data projects I&apos;ve built.</p>
        </div>

        <div className="projects-archive">
          <div className="projects-archive-grid">
            {projects.map((project) => (
              <ProjectCard
                project={project}
                key={project.slug}
                includeId={false}
                sizes="(max-width: 780px) 92vw, 44vw"
                autoplayVideo
                frameless
                priority
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
