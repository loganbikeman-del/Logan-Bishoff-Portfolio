import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Bio & Call to Action */}
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-semibold">
              Mechanical Engineer
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              I specialize in applying fundamental engineering principles and leveraging tools such as CAD and FEA to develop effective solutions to complex engineering challenges.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Passionate about CAD design, rapid prototyping, and automated testing, I focus on turning complex technical challenges into efficient, tangible engineering solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-start">
              <a href="#contact" className="cosmic-button text-center">
                Get In Touch
              </a>
              <a
                href="/projects/Logan%20Bishoff%20Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center font-medium"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Right Column: Key Focus Cards */}
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Engineering & Software</h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Applying CAD, FEA, and other engineering tools to create practical solutions to real-world problems.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Design & Prototyping</h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Utilizing rapid prototyping tools, such as 3D printing, to transform new ideas into functional designs.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Leadership</h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Collaborated with and helped lead multiple project teams, guiding them from concept development to successful project completion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};