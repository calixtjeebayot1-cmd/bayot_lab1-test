"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function SearchableProjects({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded border p-2"
      />

      <ul className="mt-4 space-y-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="text-blue-600 underline"
              >
                {project.name}
              </Link>
              <p>{project.description}</p>
            </li>
          ))
        ) : (
          <p>No projects found.</p>
        )}
      </ul>
    </div>
  );
}
