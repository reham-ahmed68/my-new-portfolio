import { Globe, Monitor, Code2, Database, Server, Layers, Palette, FileCode } from "lucide-react";

const skills = [
  {
    icon: Globe,
    title: "Front-End Development",
    description:
      "HTML, CSS, JavaScript, Bootstrap, React, PHP, Responsive Design, UI/UX.",
    highlighted: true,
  },
  {
    icon: Server,
    title: "Back-End Development",
    description:
      "C, C++, C#, Python, ASP.NET Core, MVC Architecture, RESTful APIs.",
  },
  {
    icon: Database,
    title: "Database Management",
    description: "SQL Server, MongoDB (NoSQL), Entity Framework, LINQ.",
  },
  {
    icon: Code2,
    title: "Programming Languages",
    description: "C, C++, C#, Python, JavaScript, PHP, Java.",
  },
  {
    icon: Layers,
    title: "Architecture & Patterns",
    description: "MVC Architecture, Clean Code Practices, OOP Principles.",
  },
  {
    icon: FileCode,
    title: "Version Control",
    description: "Git and GitHub for version control and collaboration.",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Skills</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-xl border p-6 bg-card transition-all duration-300 hover:border-accent ${
                  skill.highlighted
                    ? "border-accent shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                    : "border-border"
                }`}
              >
                {/* Glow effect on hover */}
                <div className="absolute -inset-px rounded-xl bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10" />

                <Icon className="w-10 h-10 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
