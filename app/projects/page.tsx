
export const metadata = {
  title: "Projects | Calixt Jee Bayot",
};

const projects = [
  {
    id: 1,
    name: "Personal Website",
    description: "My first personal website using Next.js.",
  },
  {
    id: 2,
    name: "Student Task Management System",
    description: "An application for managing student tasks.",
  },
  {
    id: 3,
    name: "Employee Management System",
    description: "A system for managing employee information.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold">
              {project.name}
            </h2>

            <p className="text-gray-600">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
