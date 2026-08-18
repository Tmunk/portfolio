import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const isLive = project.status === "live";

  return (
    <li className="group relative flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {project.name}
        </h2>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isLive
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400"
              : "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isLive ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {isLive ? "Live" : "In progress"}
        </span>
      </div>

      <p className="text-zinc-600 dark:text-zinc-400">{project.description}</p>

      {project.buildNote && (
        <p className="text-sm text-zinc-500 dark:text-zinc-500">
          {project.buildNote}
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-4">
        {isLive ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            View live project
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <span className="text-sm text-zinc-500 dark:text-zinc-500">
            Not deployed yet — added once it ships.
          </span>
        )}
        {project.accessNote && (
          <span className="text-sm text-zinc-500 dark:text-zinc-500">
            {project.accessNote}
          </span>
        )}
      </div>
    </li>
  );
}
