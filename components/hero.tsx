import Link from "next/link";
import { Github, Linkedin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">


            <div className="space-y-2">
              <p className="text-accent text-lg">{"Hi, I'm"}</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground">
                Reham Ahmed Dabei
              </h1>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                Full Stack Developer
              </h2>
            </div>

            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
              I build scalable, secure web applications and robust backend
              systems using ASP.NET Core, C#, and SQL Server with clean,
              maintainable code.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base">
                My Portfolio
              </Button>
              <a href="/resum2.pdf" download>
                <Button
                  variant="outline"
                  className="border-foreground text-foreground hover:bg-foreground hover:text-background rounded-full px-8 py-6 text-base"
                >
                  Download CV
                  <Download className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Right Content - Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl blur-sm opacity-75" />
              {/* Photo container */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-primary/50 bg-card">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
                {/* Placeholder for photo */}
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <img
                    src="/img.png"
                    alt="Reham Ahmed Dabei"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
