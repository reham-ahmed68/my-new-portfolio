import { AlertCircle, Wrench, CheckCircle2, Building2 } from "lucide-react";

const experiences = [
  {
    period: "2025 - Present",
    title: ".NET Full Stack Developer (Trainee)",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    challenge: "Building scalable web applications with modern .NET technologies.",
    action:
      "Developing web applications using ASP.NET Core and C#. Building responsive user interfaces using HTML, CSS, JavaScript, and Bootstrap. Designing and managing databases using SQL Server. Implementing MVC architecture and RESTful APIs. Working with Git and GitHub for version control.",
    result: "Gained hands-on experience with full stack development and industry best practices.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Experience</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/50 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 md:-translate-x-1/2 border-4 border-background z-10" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="rounded-xl border border-border p-6 bg-card hover:border-primary/50 transition-colors">
                    <span className="text-accent text-sm font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mt-2">
                      {exp.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="italic">{exp.company}</span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-chart-4 mt-1 shrink-0" />
                        <div>
                          <span className="text-chart-4 text-sm font-medium">
                            Challenge
                          </span>
                          <p className="text-muted-foreground text-sm">
                            {exp.challenge}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Wrench className="w-4 h-4 text-accent mt-1 shrink-0" />
                        <div>
                          <span className="text-accent text-sm font-medium">
                            Action
                          </span>
                          <p className="text-muted-foreground text-sm">
                            {exp.action}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                        <div>
                          <span className="text-green-500 text-sm font-medium">
                            Result
                          </span>
                          <p className="text-muted-foreground text-sm">
                            {exp.result}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
