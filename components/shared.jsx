import Link from "next/link";
import { CodeXml, ExternalLink, Gamepad2, GitBranch, Layers3 } from "lucide-react";
import { profile } from "../content/portfolio";

const projectIcons = { imposter: Gamepad2, archive: Layers3, resident: CodeXml };

export function Button({ href, secondary = false, children }) {
  const className = secondary ? "button secondary" : "button";
  return href.startsWith("/") ? <Link prefetch={false} className={className} href={href}>{children}</Link> :
    <a className={className} href={href}>{children}</a>;
}

export function SocialLinks() {
  return <div className="socials">{profile.links.map(({ label, url }) =>
    <a key={label} href={url}>{label} <ExternalLink size={14} aria-hidden="true" /></a>)}</div>;
}

export function Tags({ items }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectCard({ project }) {
  const Icon = projectIcons[project.id];
  return (
    <article className="project-card">
      <div className={`project-art ${project.id}`} aria-hidden="true">
        <div className="project-glyph"><Icon size={48} strokeWidth={1.35} /></div>
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Tags items={project.stack} />
        <div className="project-links">
          <a href={project.source} aria-label={`View ${project.title} source on GitHub`}><GitBranch size={17} /> Source code</a>
          {project.demo && <a href={project.demo} aria-label={`Open ${project.title} live site`}><ExternalLink size={17} /> Live site</a>}
        </div>
      </div>
    </article>
  );
}

export function PageHeading({ title, description }) {
  return <div className="page-heading"><h1>{title}</h1><p>{description}</p></div>;
}



