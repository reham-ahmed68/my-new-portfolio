import { User, MapPin, Languages } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-accent mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Code Icon */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-foreground/10 rounded-3xl blur-xl" />
              {/* Icon container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-gradient-to-br from-card to-secondary border border-border flex items-center justify-center">
                <User className="w-32 h-32 text-primary" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
              Driven by Passion & Performance
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am Reham, a passionate aspiring{" "}
                <strong className="text-foreground">.NET Full Stack Developer</strong>{" "}
                focused on building scalable, secure web applications and robust
                backend systems. Experienced in developing practical projects using{" "}
                <strong className="text-foreground">ASP.NET Core, C#, and SQL Server</strong>,
                with a strong focus on authentication, data validation, and efficient
                database management.
              </p>

              <p>
                Built several academic and personal projects following{" "}
                <strong className="text-foreground">MVC architecture</strong> and clean
                code practices. Currently seeking junior or internship opportunities
                to apply my skills, contribute to real world projects, and grow within
                a professional development team.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-accent" />
                <span className="text-foreground font-medium">Projects:</span>
                <span className="text-muted-foreground">5+</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-destructive" />
                <span className="text-foreground font-medium">Location:</span>
                <span className="text-muted-foreground">Cairo, Egypt</span>
              </div>
              <div className="flex items-center gap-2">
                <Languages className="w-5 h-5 text-primary" />
                <span className="text-foreground font-medium">Languages:</span>
                <span className="text-muted-foreground">Arabic, English, German</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
