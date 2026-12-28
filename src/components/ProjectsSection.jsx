import { Link } from "react-router-dom";
import { projectsData } from "../data/projectsData";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Recent engineering designs and technical prototypes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.slug}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col"
            >
              {/* Clickable Image Container -> Navigates to /projects/:slug */}
              <Link
                to={`/projects/${project.slug}`}
                className="relative h-56 overflow-hidden bg-secondary/20 block cursor-pointer"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Rounded Overlay Tags on Image */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-background/80 backdrop-blur-md text-foreground shadow-sm border border-border/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <Link to={`/projects/${project.slug}`}>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.summary}
                </p>

                <Link
                  to={`/projects/${project.slug}`}
                  className="text-xs font-semibold text-primary mt-auto hover:underline inline-flex items-center gap-1"
                >
                  View Details & Gallery &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};