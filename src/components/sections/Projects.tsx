import { ArrowUpRight, Eye, Github, Globe } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { profile, projects } from "@/lib/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="shell section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected projects<span>.</span></h2>
        <a className="inline-link" href={profile.github + "?tab=repositories"} target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="project-grid">
        {projects.map(project => (
          <article key={project.title} className="project">
            <Dialog>
              <div className="project-main">
                <div className={project.website ? "project-cover site-cover" : "project-cover"} aria-hidden="true">
                  {project.website ? (
                    <span className="site-window" aria-hidden="true">
                      <span className="site-address">{new URL(project.website).hostname}</span>
                      <img src={project.cover} width="1303" height="752" loading="lazy" decoding="async" alt="" />
                    </span>
                  ) : (
                    <img src={project.cover} width="1536" height="1024" loading="lazy" decoding="async" alt="" />
                  )}
                  <span className="project-preview-icon" aria-hidden="true"><Eye size={21} /></span>
                </div>
                <div className="project-title">
                  <h3>
                    <DialogTrigger aria-label={"View " + project.title + " details"} title="View case study">
                      {project.title}
                    </DialogTrigger>
                  </h3>
                  <a className="icon-button" aria-label={project.website ? "Visit " + project.title + " website" : "Open " + project.title + " on GitHub"}
                    title={project.website ? "Visit website" : "View source on GitHub"}
                    href={project.website ?? project.repository} target="_blank" rel="noreferrer">{project.website ? <Globe /> : <Github />}</a>
                </div>
              </div>
              <DialogContent className="project-detail">
                <p className="eyebrow">{project.category}</p>
                <DialogTitle>{project.title}</DialogTitle>
                {project.website && <img className="site-detail" src={project.cover} width="1303" height="752" alt={project.title + " homepage"} />}
                <DialogDescription><strong>Challenge</strong> {project.challenge}</DialogDescription>
                <p><strong>My approach</strong> {project.approach}</p>
                <p><strong>Result</strong> {project.outcome}</p>
                {!project.website && <ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>}
                <div className="case-links">
                  <a className="button primary" href={project.website ?? project.repository} target="_blank" rel="noreferrer">
                    {project.website ? <Globe size={18} /> : <Github size={18} />}
                    {project.website ? "Visit website" : "View on GitHub"} <ArrowUpRight size={17} />
                  </a>
                  {project.evidence && <a className="inline-link" href={project.evidence} target="_blank" rel="noreferrer">
                    {project.evidenceLabel} <ArrowUpRight size={16} />
                  </a>}
                </div>
              </DialogContent>
              <p>{project.summary}</p>
              <ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </Dialog>
          </article>
        ))}
      </div>
    </section>
  );
}
