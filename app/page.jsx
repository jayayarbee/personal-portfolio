import { MapPin } from "lucide-react";
import { Button, ProjectCard, SocialLinks } from "../components/shared";
import { profile, projects } from "../content/portfolio";

export default function Home() {
  return (
    <div className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow location"><MapPin size={16} aria-hidden="true" /> {profile.location}, India</p>
          <h1>Jihan<br /><span>Bangara.</span></h1>
          <p className="hero-intro">I’m a computer science student in Mangaluru. I build small web apps and tools, and I’m currently exploring cybersecurity with Kali Linux.</p>
          <div className="actions"><Button href="/projects/">Projects</Button><Button href="/contact/" secondary>Contact</Button></div>
          <SocialLinks />
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orb"><div className="orb-core" /></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-cross">+</div></div>
      </section>
      <section className="home-work" aria-labelledby="work-heading">
        <div className="section-heading"><h2 id="work-heading">Academic projects</h2><Button href="/projects/" secondary>All projects</Button></div>
        <div className="project-grid">{projects.filter(({ type }) => type === "Academic project").map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </section>
    </div>
  );
}


