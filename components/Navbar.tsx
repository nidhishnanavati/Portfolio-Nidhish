// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-200">
      <Link href="/" className="text-xl font-bold">
        Portfolio
      </Link>
      <div className="flex gap-6 text-sm font-medium">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <Link href="/projects" className="hover:text-blue-600">Projects</Link>
        <Link href="/contact" className="hover:text-blue-600">Contact</Link>
      </div>
    </nav>
  );
}