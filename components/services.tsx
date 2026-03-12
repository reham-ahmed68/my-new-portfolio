import { Database, GitBranch, Code2, Palette, Server, Monitor } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Front-End Development",
    description: "Building responsive, modern user interfaces with great UX.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    icon: Server,
    title: "Back-End Development",
    description: "Secure and scalable server-side applications using .NET ecosystem.",
    technologies: ["ASP.NET Core", "C#", "MVC", "RESTful APIs"],
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Efficient schemas optimized for performance and scalability.",
    technologies: ["SQL Server", "MongoDB", "Entity Framework", "LINQ"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-accent mb-4">Services</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group rounded-xl border border-border p-6 bg-card hover:border-primary/50 transition-all duration-300"
              >
                <Icon
                  className="w-12 h-12 text-primary mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary/50 text-xs text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
