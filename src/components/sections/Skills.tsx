import { CodeXml, Database, Server, Wrench } from "lucide-react";

const skillGroups = [
  { name: "Frontend", icon: CodeXml, tools: "React, TypeScript, JavaScript, Next.js, Tailwind CSS" },
  { name: "Backend", icon: Server, tools: "Node.js, Python, FastAPI, C#, .NET, REST APIs" },
  { name: "Databases", icon: Database, tools: "PostgreSQL, MySQL, MongoDB, Redis" },
  { name: "Tools & delivery", icon: Wrench, tools: "Git, Docker, Linux, CI/CD, Figma" },
];

export default function Skills() {
  return (
    <section id="skills" className="shell section split" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills<span>.</span></h2>
      <dl className="skills">
        {skillGroups.map(({ name, icon: Icon, tools }) => (
          <div key={name}>
            <dt><Icon size={20} aria-hidden="true" />{name}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
