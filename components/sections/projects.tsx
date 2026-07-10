"use client";

import { ExternalLink, Github } from "lucide-react";
import { useContent } from "../content";
import { ProjectVisual } from "../project-visual";
import { Reveal, SectionHeading } from "../ui";
import { Badge, ButtonLink } from "../ui/primitives";

export function ProjectsSection() {
  const t = useContent();
  const [featuredProject, ...demoProjects] = t.work.projects;
  const availableDemoProjects = demoProjects.filter((project) => project.demo);
  const visibleStatusSet = new Set([
    featuredProject?.status,
    ...availableDemoProjects.map((project) => project.status),
  ]);
  const visibleStatuses = t.work.statusLegend.filter((status) => visibleStatusSet.has(status));

  return (
    <section className="section work-section" id="projects">
      <div className="shell">
        <SectionHeading eyebrow={t.work.eyebrow} title={t.work.title} copy={t.work.copy} />
        <Reveal className="project-status-legend">
          {visibleStatuses.map((status, index) => (
            <span className={index === 0 ? "is-current" : ""} key={status}>
              <i aria-hidden="true" />{status}
            </span>
          ))}
        </Reveal>
        {featuredProject && (
          <Reveal className="project-card project-card-featured">
            <ProjectVisual type={t.projectVisuals[0]} color={t.projectColors[0]} />
            <div className="project-meta"><span>01 / {featuredProject.category}</span><span>V01</span></div>
            <h3>{featuredProject.title}</h3>
            <p>{featuredProject.description}</p>
            <div className="project-case-grid">
              <div className="project-case-item"><span>{t.work.problem}</span><p>{featuredProject.problem}</p></div>
              <div className="project-case-item"><span>{t.work.solution}</span><p>{featuredProject.solution}</p></div>
              <div className="project-case-item">
                <span>{t.work.technologies}</span>
                <div className="stack-list">{featuredProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
              <div className="project-case-item"><span>{t.work.focus}</span><p>{featuredProject.focus}</p></div>
              <div className="project-case-item project-case-next"><span>{t.work.next}</span><p>{featuredProject.next}</p></div>
            </div>
            <div className="project-status-row">
              <Badge tone="primary">{featuredProject.status}</Badge>
            </div>
            {(featuredProject.github || featuredProject.demo) && (
              <div className="project-links">
                {featuredProject.demo && (
                  <ButtonLink href={featuredProject.demo} external variant="primary"><ExternalLink size={15} />{t.work.demo}</ButtonLink>
                )}
                {featuredProject.github && (
                  <ButtonLink href={featuredProject.github} external variant="secondary"><Github size={15} />{t.work.github}</ButtonLink>
                )}
              </div>
            )}
          </Reveal>
        )}

        {availableDemoProjects.length > 0 && (
          <Reveal className="commercial-demos">
            <div className="commercial-demos-heading">
              <p>{t.work.demoGroupTitle}</p>
              <span>{t.work.unavailable}</span>
            </div>
            <div className="commercial-demos-list">
              {availableDemoProjects.map((project, index) => (
                <article className="commercial-demo-item ds-card" key={project.title}>
                  <div className="commercial-demo-meta">
                    <span>0{index + 2}</span>
                    <Badge tone={project.demo ? "primary" : "neutral"}>{project.status}</Badge>
                  </div>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="stack-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  {project.demo && (
                    <ButtonLink href={project.demo} variant="primary" className="commercial-demo-link">
                      <ExternalLink size={15} />{t.work.demo}
                    </ButtonLink>
                  )}
                </article>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
