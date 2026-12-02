export const profile = {
  name: "Jihan Abdul Rahman Bangara",
  displayName: "Jihan Bangara",
  location: "Mangaluru, Karnataka",
  school: "Sahyadri College of Engineering & Management",
  email: "",
  links: [
    { label: "GitHub", url: "https://github.com/jayayarbee" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/jihan-bangara/" },
    { label: "Behance", url: "https://www.behance.net/jihanabdulr" },
  ],
  achievements: [],
};

const repository = (name) => `https://github.com/jayayarbee/${name}`;

export const projects = [
  {
    id: "imposter",
    title: "Imposter",
    type: "Side project",
    description: "I wanted to play an existing pass-the-phone party game without ads, so I built my own ad-free version. Friends take turns giving clues and vote on who they think the imposter is.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    source: repository("imposter"),
  },
  {
    id: "archive",
    title: "Film Archive",
    type: "Academic project",
    description: "A film journal for tracking watches, reviews, lists, and the editions or formats in which films were seen.",
    stack: ["Next.js", "React", "JavaScript", "CSS"],
    source: repository("film-archive"),
  },
  {
    id: "resident",
    title: "ResidentCare",
    type: "Academic project",
    description: "An apartment and paying-guest accommodation complaint management capstone. The repository documents the interface, APIs, and SQL as separate components.",
    stack: ["HTML", "CSS", "JavaScript", "SQL"],
    source: repository("capstone-assessment-pg-complaint"),
  },
];

export const skills = [
  { title: "Programming languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript"] },
  { title: "Frontend", items: ["Next.js", "React", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Data & backend", items: ["SQL", "Supabase", "Cloudflare Workers", "REST APIs"] },
  { title: "Tools & testing", items: ["Git", "GitHub", "Vercel", "Vitest", "Lucide React"] },
];

export const navigation = [
  ["About", "/about/"], ["Projects", "/projects/"], ["Experience", "/experience/"],
  ["Skills", "/skills/"], ["Achievements", "/achievements/"], ["Contact", "/contact/"],
];
