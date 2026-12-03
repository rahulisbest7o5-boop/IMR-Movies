/*
 * Author: Aman Kumar
 */

import Link from "next/link";

//  Navigation links 
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Movies", href: "/#movies" },
];

//  Navbar 
export default function Navbar() {
  return (
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-black">
      <nav className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-yellow-400">
          IMR<span className="text-white"> Movies</span>
        </Link>

        {/* Page links and sign in button */}
        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-300 transition hover:text-yellow-400"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/login"
            className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-black transition hover:bg-yellow-300"
          >
            Sign in
          </Link>
        </div>
      </nav>
    </header>
  );
}