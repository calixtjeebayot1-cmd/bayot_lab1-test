
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto mt-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Hello, my name is Calixt Jee Bayot
        </h1>

        <p className="text-lg text-gray-600 mb-4">
          I am a BSIT student who enjoys learning about
          computers and technology.
        </p>

        <p className="text-lg text-gray-600 mb-6">
          I want to improve my programming skills and
          create useful websites.
        </p>

        <Link
          href="/projects"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          See my projects
        </Link>
      </div>
    </main>
  );
}
