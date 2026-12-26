import type { Metadata } from "next";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Projects | Your Name",
};

export default function ProjectsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.title} className="p-6 border rounded-xl space-y-3">
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p className="text-gray-600 text-sm">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-4 pt-2 text-sm font-medium text-blue-600">
              <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={project.live} target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}