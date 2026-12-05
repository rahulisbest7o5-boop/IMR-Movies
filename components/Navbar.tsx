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
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [error, setError] = useState("");

  function handleAddMovie() {
    if (pathname === "/") {
      window.dispatchEvent(new Event("imr:open-add-movie"));
      return;
    }

    router.push("/?addMovie=1#movies");
  }

  // Handle user sign out.
  async function handleSignOut() {
    setError("");

    try {
      await signOut();
      router.replace("/login");
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black text-white">

      <nav className="flex w-full flex-wrap items-center justify-between gap-4 px-6 py-4">

        {/* Company Logo */}
        <Link href="/" className="text-3xl font-bold tracking-tight">
          <span className="text-[#FFC107]">IMR</span> Movies
        </Link>

        {/* Right Navigation */}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-6">

          {/* Home */}
          <Link
            href="/"
            className="font-medium text-zinc-300 transition hover:text-[#FFC107]"
          >
            Home
          </Link>

          {/* Movies */}
          <Link
            href="/#movies"
            className="font-medium text-zinc-300 transition hover:text-[#FFC107]"
          >
            Movies
          </Link>

          {/* Admin Only: Add Movie */}
          {!loading && isAdmin && (
            <button
              type="button"
              onClick={handleAddMovie}
              className="rounded-xl bg-[#FFC107] px-5 py-3 font-semibold text-black transition hover:bg-yellow-500"
            >
              + Add Movie
            </button>
          )}

          {/* Divider */}
          <div className="hidden h-10 w-px bg-zinc-800 sm:block" />

          {/* Authentication */}
          {loading ? (
            <span className="text-sm text-zinc-400">
              Loading...
            </span>
          ) : user ? (
            <div className="flex items-center gap-5">

              {/* User Avatar */}
              <div className="flex size-12 items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-500/10 text-lg font-bold text-[#FFC107]">
                {user.email?.charAt(0).toUpperCase() || "U"}
              </div>

              {/* User Information */}
              <div className="flex flex-col items-start gap-1">
                <p className="text-sm font-semibold text-white">
                  {user.email}
                </p>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isAdmin
                      ? "bg-yellow-500/15 text-[#FFC107]"
                      : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  {isAdmin ? "Admin" : "User"}
                </span>
              </div>

              {/* Sign Out */}
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-xl border border-[#FFC107] px-6 py-3 font-semibold text-[#FFC107] transition hover:bg-[#FFC107] hover:text-black"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">

              {/* Sign In */}
              <Link
                href="/login"
                className="rounded-xl border border-[#FFC107] px-5 py-3 font-semibold text-[#FFC107] transition hover:bg-[#FFC107] hover:text-black"
              >
                Sign In
              </Link>

              {/* Sign Up */}
              <Link
                href="/signup"
                className="rounded-xl bg-[#FFC107] px-5 py-3 font-semibold text-black transition hover:bg-yellow-500"
              >
                Sign Up
              </Link>

            </div>
          )}
        </div>
      </nav>

      {/* Error Message */}
      {error && (
        <p role="alert" className="px-6 pb-3 text-sm text-red-400">
          {error}
        </p>
      )}
    </header>
  );
}