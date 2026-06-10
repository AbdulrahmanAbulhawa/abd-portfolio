import { projects } from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-neutral-900 text-white px-5 py-16 md:px-6 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm uppercase tracking-widest text-neutral-400 mb-3">
            Website Examples
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            Example websites for local business needs.
          </h2>

          <p className="text-neutral-300 text-lg leading-relaxed">
            A few sample builds showing different layouts, styles, and customer
            flows for service-based businesses.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition"
            >
<div className="h-36 md:h-56 bg-neutral-800 border-b border-white/10 flex items-center justify-center">                <div className="text-center px-6">
                  <p className="text-neutral-500 text-sm mb-2">
                    Preview placeholder
                  </p>
                  <p className="text-neutral-300 font-semibold">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm uppercase tracking-widest text-neutral-500 mb-3">
                  {project.category}
                </p>

                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-neutral-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <span className="inline-flex text-neutral-300 font-semibold">
                  Preview coming soon
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;