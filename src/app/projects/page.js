import CurtainLink from "@/components/CurtainLink";
import ProjectsArchive from "@/components/ProjectsArchive";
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

        <ProjectsArchive items={projects} />
      </main>
    </div>
  );
}
