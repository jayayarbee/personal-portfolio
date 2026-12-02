import { notFound } from "next/navigation";
import { GraduationCap, Layers3 } from "lucide-react";
import ContactForm from "../../components/contact-form";
import { Button, PageHeading, ProjectCard, SocialLinks, Tags } from "../../components/shared";
import { navigation, profile, projects, skills } from "../../content/portfolio";

const sections = Object.fromEntries(navigation.map(([label, path]) => [path.slice(1, -1), label]));

function About() {
  return <>
    <PageHeading title="About me" description="I’m Jihan Abdul Rahman Bangara, a computer science student in Mangaluru. I build web apps for coursework and sometimes for fun." />
    <div className="text-block">
      <h2>What I’m learning</h2>
      <p>I’m currently exploring cybersecurity and getting familiar with Kali Linux.</p>
    </div>
    <div className="text-block">
      <h2>Other interests</h2>
      <p>I also enjoy cinema, music, photography, and videography.</p>
    </div>
  </>;
}

function Projects() {
  return <>
    <PageHeading title="Projects" description="Projects from college and a side project." />
    <section aria-labelledby="academic-projects">
      <h2 className="subheading" id="academic-projects">Academic projects</h2>
      <div className="project-grid">{projects.filter(({ type }) => type === "Academic project").map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
    <section aria-labelledby="side-projects">
      <h2 className="subheading" id="side-projects">Side projects</h2>
      <div className="project-grid">{projects.filter(({ type }) => type === "Side project").map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
    <div className="panel design-panel"><div><h2>Design work</h2><p>Find my visual work on Behance.</p></div><Button href={profile.links.find((link) => link.label === "Behance").url} secondary>View Behance</Button></div>
  </>;
}

function Experience() {
  return <>
    <PageHeading title="Experience & education" description="Where I study and what I’ve worked on." />
    <div className="timeline">
      <article className="panel"><GraduationCap className="accent-icon" aria-hidden="true" /><p className="eyebrow">Education</p><h2>{profile.school}</h2><p>Computer science studies in {profile.location}.</p></article>
      <article className="panel"><Layers3 className="accent-icon" aria-hidden="true" /><p className="eyebrow">Academic project</p><h2>ResidentCare capstone</h2><p>Designed the interface, API components, and SQL for a complaint-management use case.</p><Button href="/projects/" secondary>View the capstone</Button></article>
    </div>
  </>;
}

function Skills() {
  return <>
    <PageHeading title="Skills" description="Languages, frameworks, and tools I’ve used in my projects." />
    <div className="info-grid">{skills.map(({ title, items }) => <article className="panel" key={title}><h2>{title}</h2><Tags items={items} /></article>)}</div>
    <div className="text-block"><h2>Currently exploring</h2><p>Cybersecurity and Kali Linux.</p></div>
  </>;
}

function Achievements() {
  return <>
    <PageHeading title="Achievements" description="Certifications, awards, and hackathon participation." />
    {profile.achievements.length ? <div className="info-grid">{profile.achievements.map(({ title, description }) =>
      <article className="panel" key={title}><h2>{title}</h2><p>{description}</p></article>)}</div> :
      <div className="panel"><p>I haven’t added any entries yet.</p><Button href="/projects/" secondary>Browse projects</Button></div>}
  </>;
}

function Contact() {
  const linkedIn = profile.links.find((link) => link.label === "LinkedIn").url;
  return <>
    <PageHeading title="Get in touch" description="You can reach me on LinkedIn." />
    <div className="contact-grid">
      <ContactForm email={profile.email} linkedIn={linkedIn} />
      <aside className="panel"><h2>Find me online</h2><SocialLinks />{profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}</aside>
    </div>
  </>;
}

const pages = { about: About, projects: Projects, experience: Experience, skills: Skills, achievements: Achievements, contact: Contact };

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  if (!Object.hasOwn(sections, section)) notFound();
  return { title: sections[section] };
}

export default async function SectionPage({ params }) {
  const { section } = await params;
  if (!Object.hasOwn(pages, section)) notFound();
  const Page = pages[section];
  return <div className="shell inside"><Page /></div>;
}

