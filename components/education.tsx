///////////////////////////
"use client"; // لازم الأول حاجة في الملف
import { GraduationCap, Award, ExternalLink } from "lucide-react";


const certifications = [
  {
    title: "Software Engineering Fundamentals (SEF)",
    organization: "SEF",
    year: "2024",
    icon: "SEF",
    fileUrl: "/certification.png"
  },

  {
    title: "Full Stack .NET Developer Track",
    organization: "DEPI",
    year: "2025",
    icon: ".NET",
    fileUrl: "/certification.png"
  },
];

export function Education() {
  return (
    <section id="education" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            Education & Certifications
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Education</h3>
            </div>

            <div className="rounded-xl border border-accent p-6 bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-foreground">
                    Bachelor in Computer Science and Artificial Intelligence
                  </h4>
                  <p className="text-accent text-sm font-medium">
                    Department: Information System
                  </p>
                  <p className="text-muted-foreground">
                    Helwan University, Egypt
                    <br />
                    2023 - 2027
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-chart-4" />
              <h3 className="text-2xl font-bold text-foreground">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl border border-border p-4 bg-card hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* هنا ضفت onClick للتحميل */}
                    <div
                      className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 cursor-pointer"
                      onClick={() => {
                        if (cert.fileUrl) {
                          const link = document.createElement("a");
                          link.href = cert.fileUrl;
                          link.download = `${cert.title}.png`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }
                      }}
                    >
                      <span className="text-accent text-xs font-bold">{cert.icon}</span>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {cert.organization} - {cert.year}
                      </p>
                    </div>
                  </div>

                  {cert.fileUrl && (
                    <a href={cert.fileUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
