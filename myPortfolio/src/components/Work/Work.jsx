import React, { useState, useEffect } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative py-16 sm:py-20 px-5 sm:px-[7vw] lg:px-[10vw]"
    >
      <div className="text-center mb-10 sm:mb-14">
        <h2 className="title-3d text-3xl sm:text-4xl font-bold">Projects</h2>
        <div className="accent-line" />
        <p className="text-mist mt-4 text-sm sm:text-base max-w-2xl mx-auto">
          A showcase of the projects I have worked on, highlighting my skills and experience in various technologies
        </p>
      </div>

      <div className="grid gap-5 sm:gap-7 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <button
            type="button"
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="card-3d cursor-pointer text-left rounded-2xl overflow-hidden"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            </div>
            <div className="relative p-5">
              <h3 className="text-lg sm:text-xl font-semibold text-foam">{project.title}</h3>
              {project.subtitle && (
                <p className="text-copper text-xs font-medium mt-0.5 mb-2.5">
                  {project.subtitle}
                </p>
              )}
              <p className="text-mist mb-4 line-clamp-3 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="bg-ink/70 text-copper text-[11px] sm:text-xs font-medium rounded-full px-2.5 py-1 border border-copper/20"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 5 && (
                  <span className="bg-ink/70 text-mist text-[11px] sm:text-xs font-medium rounded-full px-2.5 py-1 border border-line">
                    +{project.tags.length - 5}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/85 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="card-3d rounded-t-2xl sm:rounded-2xl w-full max-w-5xl max-h-[90dvh] flex flex-col relative hover:transform-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-3.5 right-3.5 z-20 text-foam hover:text-copper bg-ink/90 border border-line/70 rounded-full w-9 h-9 flex items-center justify-center text-xl transition-colors"
              aria-label="Close"
            >
              &times;
            </button>

            <div className="overflow-y-auto overscroll-contain flex-1 px-5 pb-6 pt-14 sm:p-7">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-ink border border-line/70 shadow-lg">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-mist font-semibold mb-2">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-ink text-copper text-xs font-medium rounded-full px-2.5 py-1 border border-copper/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:flex gap-3 mt-auto pt-2">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-ink border border-line hover:border-copper text-foam px-4 py-2.5 rounded-xl text-center text-sm font-medium transition-colors"
                    >
                      View Code
                    </a>
                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d flex-1 px-4 py-2.5 rounded-xl text-center text-sm font-semibold"
                    >
                      View Live
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center pr-0 lg:pr-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-foam">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.subtitle && (
                    <p className="text-copper text-sm font-medium mt-1 mb-3">
                      {selectedProject.subtitle}
                    </p>
                  )}
                  <p className="text-mist mb-4 text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {selectedProject.highlights && (
                    <div className="grid gap-2.5">
                      {selectedProject.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="bg-ink/60 border-l-2 border-copper/75 rounded-r-xl px-3.5 py-2.5"
                        >
                          <span className="text-foam font-semibold text-xs sm:text-sm">
                            {item.label}:{" "}
                          </span>
                          <span className="text-mist text-xs sm:text-sm leading-relaxed">
                            {item.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex lg:hidden shrink-0 gap-3 border-t border-line/70 bg-ink/90 px-5 py-3.5">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-ink border border-line hover:border-copper text-foam px-4 py-2.5 rounded-xl text-center text-sm font-medium transition-colors"
              >
                View Code
              </a>
              <a
                href={selectedProject.webapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d flex-1 px-4 py-2.5 rounded-xl text-center text-sm font-semibold"
              >
                View Live
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
