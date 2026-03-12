import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "React Shopping Platform",
    description:
      "A full front-end shopping platform using HTML, CSS, JavaScript, Bootstrap, and React. Features categories such as clothing, furniture, mobile phones, and accessories with product listing, responsive UI, and interactive shopping cart.",
    date: "Feb 2025",
    link: "#",
    github: "#",
    technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
  },
  {
    title: "Online Shopping (Clothing)",
    description:
      "A front-end shopping website for clothing featuring layout design, responsive structure, product sections, and interactive features such as buttons and navigation menus.",
    date: "Dec 2024",
    link: "#",
    github: "#",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
  },
  {
    title: "Responsive Bootstrap Website",
    description:
      "A responsive website layout using Bootstrap with custom styling via CSS and basic JavaScript features. Practiced layout structure, responsiveness, and beginner interactivity.",
    date: "Aug 2024",
    link: "#",
    github: "#",
    technologies: ["Bootstrap", "CSS", "JavaScript"],
  },
  {
    title: "Furniture Landing Page",
    description:
      "A modern furniture website landing page using HTML, CSS, and Font Awesome icons. Practiced layout techniques, UI styling, and icon integration for visual enhancement.",
    date: "Jul 2024",
    link: "#",
    github: "#",
    technologies: ["HTML", "CSS", "Font Awesome"],
  },
  {
    title: "HTML/CSS Practice Website",
    description:
      "A beginner-level static website built using HTML and CSS to practice web layout, semantic structure, and responsive design fundamentals.",
    date: "Jun 2024",
    link: "#",
    github: "#",
    technologies: ["HTML", "CSS"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-accent mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden"
            >
              {/* Glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl opacity-50 blur-sm group-hover:opacity-75 transition-opacity" />

              {/* Card content */}
              <div className="relative rounded-2xl bg-card border border-border overflow-hidden">
                {/* Project Preview */}
                <div className="aspect-video bg-gradient-to-br from-secondary to-card flex items-center justify-center border-b border-border">
                  <div className="w-full h-full relative overflow-hidden">
                    {/* Mock browser window */}
                    <div className="absolute inset-4 rounded-lg bg-background/80 shadow-2xl overflow-hidden">
                      <div className="h-6 bg-secondary/80 flex items-center px-2 gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-chart-4/50" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                      </div>
                      <div className="p-3 space-y-2">
                        <div className="h-2 w-3/4 bg-muted rounded" />
                        <div className="h-2 w-1/2 bg-muted rounded" />
                        <div className="h-8 w-full bg-muted/50 rounded mt-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-accent font-medium">
                      {project.date}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="View live project"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
