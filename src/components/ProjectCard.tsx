import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  isDark: boolean;
};

function ProjectCard({ project, isDark }: ProjectCardProps) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-2 ${
        isDark
          ? "border-slate-800 bg-slate-900"
          : "border-blue-200 bg-white"
      }`}
    >
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} website preview`}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-500">
          {project.category}
        </p>

        <h3 className="text-xl font-bold">{project.title}</h3>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`rounded-full px-3 py-1 text-xs ${
                isDark
                  ? "bg-slate-800 text-slate-300"
                  : "bg-blue-50 text-slate-700"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-5 text-sm font-semibold">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:text-blue-400"
          >
            Live Preview ↗
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:text-blue-400"
          >
            Source Code ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
