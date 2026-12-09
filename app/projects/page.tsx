import { projects } from "@/lib/projects";
import SearchableProjects from "./searchable-projects";

export const metadata = {
  title: "Projects | Calixt Jee Bayot",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>

      <SearchableProjects projects={projects} />
    </main>
  );
}
