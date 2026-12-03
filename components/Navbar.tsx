/*
 * File: components/Navbar.tsx
 * Author: Aman Kumar
 * Date: December 3, 2026
 * Description: Navbar is the static navigation bar shown at the top of every
 * page of the IMR Movies portal. It takes no props and keeps no state, so it
 * does not need "use client". It builds its page links from the navLinks
 * array with .map(), using the Next.js Link component so pages change without
 * a full reload, and it stays stuck to the top of the screen while scrolling.
 * Its output is a header with the IMR logo, links to Home and the Movies
 * section and an Add movie button that opens the movie form on the home page.
 */

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

//  Navigation links 
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Movies", href: "/#movies" },
];

//  Navbar 
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleAddMovie() {
    if (pathname === "/") {
      window.dispatchEvent(new Event("imr:open-add-movie"));
      return;
    }

    router.push("/?addMovie=1#movies");
  }

  return (
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-black">
      <nav className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-yellow-400">
          IMR<span className="text-white"> Movies</span>
        </Link>

        {/* Page links and add movie button */}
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

          <button
            type="button"
            onClick={handleAddMovie}
            className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-black transition hover:bg-yellow-300"
          >
            Add movie
          </button>
        </div>
      </nav>
    </header>
  );
}