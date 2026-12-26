import Link from "next/link";

const skills = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Python"];

export default function Home() {
  return (
    <section className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Hi, I&apos;m Your Name</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Full-stack software engineer building fast, scalable web applications and automation workflows.
        </p>
        <div className="flex gap-4 pt-2">
          <Link href="/projects" className="px-5 py-2.5 bg-black text-white rounded-lg text-sm font-medium">
            View Projects
          </Link>
          <Link href="/contact" className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-medium">
            Contact Me
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}