const phone = "+263 78 585 9500";

export const profile = {
  email: "waynepopy@gmail.com",
  phone,
  whatsapp: "https://wa.me/" + phone.replace(/\D/g, ""),
  github: "https://github.com/waynepopi",
  linkedin: "https://www.linkedin.com/in/wayne-popi-399129369/",
  cv: "/resume/Wayne-Popi-CV.pdf",
};

export const sections = ["home", "projects", "about", "skills", "contact"] as const;

type Project = {
  title: string;
  category: string;
  cover: string;
  tools: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  evidence?: string;
  evidenceLabel?: string;
} & ({ website: string; repository?: never } | { repository: string; website?: never });

export const projects: Project[] = [
  {
    title: "Civil Legacy",
    category: "Engineering & construction",
    cover: "/images/civil-legacy.webp",
    website: "https://civillegacy.com/",
    tools: ["Online payments", "Training Hub"],
    summary: "I built the company website, integrated online payments and developed a training portal.",
    challenge: "Construction clients needed to pay for services. Aspiring engineers needed a way to find and join courses.",
    approach: "I separated the service and payment process from course enrolment, giving each audience a clear path through the site.",
    outcome: "Clients can pay for construction services online. Engineers can browse and enrol in courses through the Training Hub.",
    evidence: "https://civillegacy.com/Training",
    evidenceLabel: "Training Hub",
  },
  {
    title: "Deadzone",
    category: "Windows application",
    cover: "/images/deadzone.webp",
    repository: profile.github + "/redeadzone",
    tools: ["C#", ".NET", "WPF", "SDL3"],
    summary: "I developed a Windows app in C# to measure controller drift and filter input in real time.",
    challenge: "The original 30% limit was too low to compensate for severe controller drift.",
    approach: "I updated the slider, saved settings and input processing together so the same threshold applies at every step.",
    outcome: "The range now reaches 100%. Automated tests check a 51% recommendation and the upper limit.",
    evidence: "https://github.com/waynepopi/redeadzone/blob/main/tests/Deadzone.Core.Tests/DeadzoneSuggestionTests.cs",
    evidenceLabel: "See tests",
  },
  {
    title: "News Credibility Checker",
    category: "Browser extension",
    cover: "/images/news.webp",
    repository: profile.github + "/news-credibility-checker",
    tools: ["JavaScript", "Manifest V3", "FastAPI"],
    summary: "I built a browser extension and connected it to our team’s FastAPI service for news analysis.",
    challenge: "Publishers structure articles differently. A single rule could miss the author or include adverts and navigation.",
    approach: "I wrote the extension to read metadata first, then try visible headings, bylines and paragraphs. I connected it to the team’s analysis API.",
    outcome: "Readers can check an article or a highlighted claim and inspect evidence links and warnings without leaving the page.",
    evidence: "https://github.com/waynepopi/news-credibility-checker/blob/main/extension/content.js",
    evidenceLabel: "See extractor",
  },
];
