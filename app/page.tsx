import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:py-24">
      <header className="mb-16">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          Thomas Munk
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          I build real, deployed software with AI-assisted engineering — not
          mockups, not coming-soon pages.
        </p>
        <p className="mt-3 text-zinc-500 dark:text-zinc-500">
          Everything below is solo-built and shipped with Claude Code using a
          six-agent pipeline — Master Controller, Dev Team, QA1, Pipeman,
          GroundTruth — that gates every sprint on a passing code audit and a
          live test against the real deploy.
        </p>
      </header>

      <main className="flex-1">
        <ul className="flex flex-col gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </ul>
      </main>

      <footer className="mt-20 border-t border-zinc-200 pt-8 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        More projects get added here once they ship.
      </footer>
    </div>
  );
}
