import { Star, Linkedin, Sparkles } from "lucide-react";

const testimonials = [
  {
    rating: 5,
    badge: "Dedicated Learner",
    badgeColor: "text-primary bg-primary/20",
    quote:
      "Reham demonstrated exceptional dedication in the DEPI Full Stack .NET program. Her grasp of front-end and back-end technologies, combined with her clean code practices, made her stand out among her peers.",
    author: "DEPI Instructor",
    role: "Training Program Lead",
    initials: "DI",
  },
  {
    rating: 5,
    badge: "Fast Learner",
    badgeColor: "text-green-400 bg-green-400/20",
    quote:
      "Reham shows remarkable ability to quickly understand new concepts and apply them in practical projects. Her work on React and responsive design demonstrates strong front-end skills.",
    author: "Project Mentor",
    role: "Senior Developer",
    initials: "PM",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Testimonials</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-xl border border-border p-6 bg-card hover:border-primary/50 transition-colors"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>

                {/* Badge */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${testimonial.badgeColor}`}
                >
                  <Sparkles className="w-3 h-3" />
                  {testimonial.badge}
                </span>
              </div>

              {/* Quote */}
              <p className="text-muted-foreground italic leading-relaxed mb-6">
                {'"'}
                {testimonial.quote}
                {'"'}
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-accent">{testimonial.role}</p>
                  </div>
                </div>

                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
