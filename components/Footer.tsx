/*
 * File: components/Footer.tsx
 * Author: Aman Kumar
 * Date: December 3, 2026
 * Description: Footer is the static footer shown at the bottom of every page
 * of the IMR Movies portal. It takes no props and keeps no state, so it does
 * not need "use client". It shows the company name and a short description,
 * the company's contact details (address, phone and email) and quick links
 * built from the footerLinks array with .map(). Its output is a footer with
 * three columns on wide screens, one column on phones, and a copyright line.
 */

import Link from "next/link";

//  Quick links 
const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Movies", href: "/#movies" },
  { label: "Sign in", href: "/login" },
];

//  Footer 
export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black text-gray-400">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-6 py-10 md:grid-cols-3">
        {/* Company information */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">
            IMR<span className="text-white"> Movies</span>
          </h2>
          <p className="mt-3">
            Internet Movies Rental Company. We keep our movie catalogue up to
            date so you can find your next favourite film.
          </p>
        </div>

        {/* Contact information */}
        <div>
          <h3 className="mb-4 font-semibold text-white">Contact us</h3>
          <ul className="grid gap-2">
            <li>1301 16 Ave NW, Calgary, AB T2M 0L4</li>
            <li>
              Phone:{" "}
              <a href="tel:+14035550199" className="hover:text-yellow-400">
                403-555-0199
              </a>
            </li>
            <li>
              Email:{" "}
              <a
                href="mailto:info@imrmovies.ca"
                className="break-all hover:text-yellow-400"
              >
                info@imrmovies.ca
              </a>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 font-semibold text-white">Quick links</h3>
          <ul className="grid gap-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-yellow-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-zinc-800 py-5 text-center text-sm">
        © 2026 IMR Movies. All rights reserved.
      </div>
    </footer>
  );
}