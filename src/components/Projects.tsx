import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

type ProjectsProps = {
  isDark: boolean;
};

function Projects({ isDark }: ProjectsProps) {
  return (
    <section
      id="projects"
      className={`px-5 py-24 ${
        isDark ? "bg-slate-950 text-white" : "bg-blue-100 text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
            03 / Selected Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Things I've built.
          </h2>

          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            A collection of projects showcasing my approach to building
            functional, responsive, and user-friendly digital experiences.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              isDark={isDark}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
