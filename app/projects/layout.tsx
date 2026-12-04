export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b p-4">
        <h2 className="text-lg font-bold">
          My Projects
        </h2>
      </header>

      {children}
    </>
  );
}
